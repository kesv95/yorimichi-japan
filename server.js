const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = __dirname;
const ENV_FILE = path.join(ROOT, '.env');

if (fs.existsSync(ENV_FILE)) {
    for (const line of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
        const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
        if (match && !match[1].startsWith('#') && process.env[match[1]] === undefined) {
            process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
        }
    }
}

const PORT = Number(process.env.PORT || 4173);
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || `http://localhost:${PORT}/auth/google/callback`;
const sessions = new Map();
const oauthStates = new Map();
// 회원별 저장 여행지. Git에 올리지 않는 .data 폴더에 JSON 파일로 보관해요.
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const MAX_SAVED_DESTINATIONS = 200;
let usersCache = null;

function loadUsers() {
    if (usersCache) return usersCache;
    try {
        usersCache = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
        if (!usersCache || typeof usersCache !== 'object' || Array.isArray(usersCache)) usersCache = {};
    } catch {
        usersCache = {};
    }
    return usersCache;
}

function saveUsers() {
    fs.mkdirSync(DATA_DIR, {recursive: true});
    const temporary = `${USERS_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(temporary, JSON.stringify(usersCache, null, 2));
    fs.renameSync(temporary, USERS_FILE);
}

function userRecord(user) {
    const users = loadUsers();
    const record = users[user.id] || {savedDestinations: []};
    record.name = user.name;
    record.email = user.email;
    if (!Array.isArray(record.savedDestinations)) record.savedDestinations = [];
    if (!Array.isArray(record.savedFlights)) record.savedFlights = [];
    users[user.id] = record;
    return record;
}

function sessionUser(request) {
    const sessionId = parseCookies(request).yj_session;
    const session = sessionId && sessions.get(sessionId);
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
        sessions.delete(sessionId);
        return null;
    }
    return session.user;
}

function readJsonBody(request, limit = 4096) {
    return new Promise((resolve, reject) => {
        if (!/^application\/json\b/i.test(request.headers['content-type'] || '')) {
            reject(Object.assign(new Error('JSON 요청만 받을 수 있어요.'), {status: 415}));
            return;
        }
        let size = 0;
        const chunks = [];
        request.on('data', chunk => {
            size += chunk.length;
            if (size > limit) {
                reject(Object.assign(new Error('요청 내용이 너무 커요.'), {status: 413}));
                request.destroy();
                return;
            }
            chunks.push(chunk);
        });
        request.on('end', () => {
            try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
            catch { reject(Object.assign(new Error('요청 형식이 올바르지 않아요.'), {status: 400})); }
        });
        request.on('error', reject);
    });
}

function validDestinationName(value) {
    return typeof value === 'string' && /^[^\u0000-\u001f<>"'&]{1,30}$/.test(value.trim()) ? value.trim() : '';
}

function persistUsers(response) {
    try {
        saveUsers();
        return true;
    } catch (error) {
        console.error('회원 데이터를 파일에 쓰지 못했어요:', error.message);
        json(response, 500, {error: '저장하지 못했어요. 잠시 후 다시 시도해 주세요.'});
        return false;
    }
}

// 계정에 저장하는 내 혜택 항목. app.js의 saveBenefitProfile()과 같은 키를 써요.
const BENEFIT_FIELDS = {
    cardName: 'text', cardCondition: 'text', cardEligible: 'boolean',
    cardRate: 'number', cardCap: 'number', cardMinSpend: 'number',
    milesBalance: 'number', mileValue: 'number', miles: 'number',
    pointsBalance: 'number', pointValue: 'number', points: 'number'
};

function cleanBenefits(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
    const benefits = {};
    for (const [key, type] of Object.entries(BENEFIT_FIELDS)) {
        const value = input[key];
        if (value === undefined) continue;
        if (type === 'text' && typeof value === 'string' && value.length <= 80) benefits[key] = value.trim();
        else if (type === 'boolean' && typeof value === 'boolean') benefits[key] = value;
        else if (type === 'number' && Number.isFinite(value) && value >= 0 && value <= 1e9) benefits[key] = value;
        else return null;
    }
    return benefits;
}

async function handleBenefits(request, response) {
    const user = sessionUser(request);
    if (!user) return json(response, 401, {error: '로그인이 필요해요.'});
    const record = userRecord(user);
    if (request.method === 'GET') return json(response, 200, {benefits: record.benefits || null, updatedAt: record.benefitsUpdatedAt || null});
    if (request.method !== 'PUT') return json(response, 405, {error: '지원하지 않는 요청이에요.'});
    let body;
    try { body = await readJsonBody(request); }
    catch (error) { return json(response, error.status || 400, {error: error.message}); }
    const benefits = cleanBenefits(body.benefits);
    if (!benefits) return json(response, 400, {error: '혜택 정보 형식을 확인해 주세요.'});
    record.benefits = benefits;
    record.benefitsUpdatedAt = new Date().toISOString();
    if (!persistUsers(response)) return;
    return json(response, 200, {benefits, updatedAt: record.benefitsUpdatedAt});
}

const MAX_SAVED_FLIGHTS = 50;
const CODE_PATTERN = /^[A-Z0-9]{2,3}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DATETIME_PATTERN = /^\d{4}-\d{2}-\d{2}T[\d:.+\-Z]{5,25}$/;
const shortText = (value, max = 40) => typeof value === 'string' && value.length <= max && !/[\u0000-\u001f<>]/.test(value) ? value.trim() : '';

function cleanLeg(leg) {
    if (!leg || typeof leg !== 'object') return null;
    const departAt = typeof leg.departAt === 'string' && DATETIME_PATTERN.test(leg.departAt) ? leg.departAt : '';
    if (!departAt) return null;
    return {
        departAt,
        arriveAt: typeof leg.arriveAt === 'string' && DATETIME_PATTERN.test(leg.arriveAt) ? leg.arriveAt : '',
        from: CODE_PATTERN.test(leg.from || '') ? leg.from : '',
        to: CODE_PATTERN.test(leg.to || '') ? leg.to : '',
        stops: Number.isInteger(leg.stops) && leg.stops >= 0 && leg.stops < 10 ? leg.stops : 0
    };
}

function cleanFlight(input) {
    if (!input || typeof input !== 'object') return null;
    const tripType = input.tripType === 'oneway' ? 'oneway' : 'round';
    const outbound = cleanLeg(input.outbound);
    const inbound = tripType === 'round' ? cleanLeg(input.inbound) : null;
    const amount = Number(input.amount);
    const adults = Number(input.adults);
    const flight = {
        origin: /^[A-Z]{3}$/.test(input.origin || '') ? input.origin : '',
        destination: /^[A-Z]{3}$/.test(input.destination || '') ? input.destination : '',
        destinationCity: shortText(input.destinationCity, 20),
        tripType,
        departureDate: DATE_PATTERN.test(input.departureDate || '') ? input.departureDate : '',
        returnDate: tripType === 'round' && DATE_PATTERN.test(input.returnDate || '') ? input.returnDate : '',
        adults: Number.isInteger(adults) && adults >= 1 && adults <= 9 ? adults : 1,
        airline: shortText(input.airline, 40),
        airlineCode: CODE_PATTERN.test(input.airlineCode || '') ? input.airlineCode : '',
        flightNumber: /^[A-Z0-9]{2,8}$/.test(input.flightNumber || '') ? input.flightNumber : '',
        amount: Number.isFinite(amount) && amount > 0 && amount < 1e9 ? Math.round(amount) : 0,
        currency: input.currency === 'KRW' ? 'KRW' : '',
        outbound,
        inbound,
        bookingUrl: typeof input.bookingUrl === 'string' && input.bookingUrl.length <= 2000 && input.bookingUrl.startsWith('https://www.aviasales.com/') ? input.bookingUrl : ''
    };
    if (!flight.origin || !flight.destination || !flight.departureDate || !flight.outbound || !flight.amount || !flight.currency || (tripType === 'round' && (!flight.returnDate || !flight.inbound))) return null;
    return flight;
}

const sameFlight = (a, b) => a.origin === b.origin && a.destination === b.destination && a.airlineCode === b.airlineCode
    && a.flightNumber === b.flightNumber && a.outbound?.departAt === b.outbound?.departAt && (a.inbound?.departAt || '') === (b.inbound?.departAt || '');

async function handleSavedFlights(request, response) {
    const user = sessionUser(request);
    if (!user) return json(response, 401, {error: '관심 항공권을 저장하려면 로그인이 필요해요.'});
    const record = userRecord(user);
    if (request.method === 'GET') return json(response, 200, {savedFlights: record.savedFlights});
    let body;
    try { body = await readJsonBody(request); }
    catch (error) { return json(response, error.status || 400, {error: error.message}); }

    if (request.method === 'POST') {
        const flight = cleanFlight(body.flight);
        if (!flight) return json(response, 400, {error: '저장할 항공권 정보를 확인해 주세요.'});
        if (!record.savedFlights.some(item => sameFlight(item, flight))) {
            if (record.savedFlights.length >= MAX_SAVED_FLIGHTS) {
                return json(response, 409, {error: `관심 항공권은 최대 ${MAX_SAVED_FLIGHTS}개까지 저장할 수 있어요.`});
            }
            record.savedFlights.unshift({id: crypto.randomBytes(8).toString('hex'), ...flight, savedAt: new Date().toISOString()});
        }
    } else if (request.method === 'DELETE') {
        if (typeof body.id !== 'string' || !/^[a-f0-9]{16}$/.test(body.id)) return json(response, 400, {error: '삭제할 항공권을 확인해 주세요.'});
        record.savedFlights = record.savedFlights.filter(item => item.id !== body.id);
    } else {
        return json(response, 405, {error: '지원하지 않는 요청이에요.'});
    }
    if (!persistUsers(response)) return;
    return json(response, 200, {savedFlights: record.savedFlights});
}

async function handleDeleteAccount(request, response) {
    const user = sessionUser(request);
    if (!user) return json(response, 401, {error: '로그인이 필요해요.'});
    try { await readJsonBody(request); }
    catch (error) { return json(response, error.status || 400, {error: error.message}); }
    const users = loadUsers();
    delete users[user.id];
    if (!persistUsers(response)) return;
    for (const [sessionId, session] of sessions) {
        if (session.user?.id === user.id) sessions.delete(sessionId);
    }
    setCookie(response, 'yj_session', '', 0);
    return json(response, 200, {ok: true});
}

async function handleSavedDestinations(request, response) {
    const user = sessionUser(request);
    if (!user) return json(response, 401, {error: '여행지를 저장하려면 로그인이 필요해요.'});
    const record = userRecord(user);
    if (request.method === 'GET') return json(response, 200, {savedDestinations: record.savedDestinations});

    let body;
    try { body = await readJsonBody(request); }
    catch (error) { return json(response, error.status || 400, {error: error.message}); }
    const name = validDestinationName(body.name);
    if (!name) return json(response, 400, {error: '저장할 여행지 이름을 확인해 주세요.'});

    if (request.method === 'POST') {
        if (!record.savedDestinations.some(item => item.name === name)) {
            if (record.savedDestinations.length >= MAX_SAVED_DESTINATIONS) {
                return json(response, 409, {error: `여행지는 최대 ${MAX_SAVED_DESTINATIONS}곳까지 저장할 수 있어요.`});
            }
            record.savedDestinations.unshift({name, savedAt: new Date().toISOString()});
        }
    } else if (request.method === 'DELETE') {
        record.savedDestinations = record.savedDestinations.filter(item => item.name !== name);
    } else {
        return json(response, 405, {error: '지원하지 않는 요청이에요.'});
    }
    if (!persistUsers(response)) return;
    return json(response, 200, {savedDestinations: record.savedDestinations});
}

function parseCookies(request) {
    return Object.fromEntries((request.headers.cookie || '').split(';').map(part => {
        const separator = part.indexOf('=');
        if (separator < 0) return ['', ''];
        return [part.slice(0, separator).trim(), decodeURIComponent(part.slice(separator + 1).trim())];
    }).filter(([key]) => key));
}

function setCookie(response, name, value, maxAge) {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    const current = response.getHeader('Set-Cookie');
    const cookie = `${name}=${encodeURIComponent(value)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure}`;
    response.setHeader('Set-Cookie', current ? [...(Array.isArray(current) ? current : [current]), cookie] : cookie);
}

function redirect(response, location) {
    response.writeHead(302, {Location: location, 'Cache-Control': 'no-store'});
    response.end();
}

function authNotConfigured(response) {
    return json(response, 503, {error: 'Google 로그인을 설정하지 않았어요. 서버 .env에 GOOGLE_CLIENT_ID와 GOOGLE_CLIENT_SECRET을 설정해 주세요.'});
}

const AIRLINE_NAMES = {
    KE: '대한항공', OZ: '아시아나항공', '7C': '제주항공', LJ: '진에어', TW: '티웨이항공', BX: '에어부산',
    RS: '에어서울', ZE: '이스타항공', YP: '에어프레미아', RF: '에어로케이', JL: '일본항공', NH: '전일본공수(ANA)',
    MM: '피치항공', GK: '젯스타 재팬', BC: '스카이마크', ZG: 'ZIPAIR', HD: '에어두', '6J': '솔라시드에어',
    NU: '일본트랜스오션항공', UO: '홍콩익스프레스', VJ: '비엣젯항공', '5J': '세부퍼시픽'
};

function json(response, status, data) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
    });
    response.end(JSON.stringify(data));
}

function bookingUrl(link) {
    if (typeof link !== 'string' || !link.startsWith('/')) return '';
    const url = new URL(link, 'https://www.aviasales.com');
    if (process.env.TRAVELPAYOUTS_MARKER) url.searchParams.set('marker', process.env.TRAVELPAYOUTS_MARKER);
    return url.toString();
}

function addMinutes(iso, minutes) {
    const time = Date.parse(iso || '');
    if (!Number.isFinite(time) || !Number.isFinite(Number(minutes)) || !Number(minutes)) return undefined;
    return new Date(time + Number(minutes) * 60000).toISOString();
}

function normalizeOffer(item, index, currency) {
    const code = String(item.airline || '').toUpperCase();
    const amount = Number(item.price ?? item.value);
    return {
        id: `${code}${item.flight_number || ''}-${item.departure_at || ''}-${index}`,
        airline: AIRLINE_NAMES[code] || code || '항공사',
        airlineCode: code || '—',
        flightNumber: item.flight_number ? `${code}${item.flight_number}` : '',
        amount: Number.isFinite(amount) ? amount : 0,
        currency,
        outbound: {
            from: item.origin_airport || item.origin, to: item.destination_airport || item.destination,
            departAt: item.departure_at, arriveAt: addMinutes(item.departure_at, item.duration_to),
            stops: Number(item.transfers) || 0
        },
        inbound: item.return_at ? {
            from: item.destination_airport || item.destination, to: item.origin_airport || item.origin,
            departAt: item.return_at, arriveAt: addMinutes(item.return_at, item.duration_back),
            stops: Number(item.return_transfers) || 0
        } : null,
        // Travelpayouts Data API는 수하물 정보를 제공하지 않아요.
        baggage: {status: 'unknown', text: '판매처에서 확인 필요'},
        bookingUrl: bookingUrl(item.link),
        source: 'Travelpayouts'
    };
}

// 한국 국제공항 → 일본 공항 직항 노선 목록
// 공항 쌍마다 Travelpayouts에서 최근 직항 운임이 있는지 확인해 실제로 검색되는 노선만 남겨요.
const KOREAN_ORIGINS = [
    ['ICN', '인천'], ['GMP', '김포'], ['PUS', '부산(김해)'], ['CJU', '제주'],
    ['TAE', '대구'], ['CJJ', '청주'], ['MWX', '무안'], ['YNY', '양양']
];
// app.js의 flightDestinationCodes에 쓰인 일본 공항(도시) 코드와 같게 유지하세요.
const JAPAN_DESTINATION_CODES = [
    'TYO', 'HND', 'KIX', 'CTS', 'KMQ', 'FUK', 'NGO', 'OKA', 'NGS', 'HIJ', 'SDJ', 'UKB', 'MYJ', 'KMJ', 'KOJ', 'AOJ', 'AKJ',
    'HKD', 'OBO', 'FSZ', 'OKJ', 'KIJ', 'KKJ', 'TAK', 'OIT', 'KMI', 'ISG', 'SHI', 'AXT', 'TOY', 'YGJ', 'HSG', 'TKS'
];
const ROUTES_SEED_FILE = path.join(ROOT, 'routes-kr-jp.json');
const ROUTES_CACHE_FILE = path.join(ROOT, '.cache', 'routes-kr-jp.json');
const ROUTES_TTL_MS = 24 * 60 * 60 * 1000;
let routesData = null;
let routesBuild = null;

function readRoutesFile(file) {
    try {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        return Array.isArray(data.origins) && data.origins.length ? data : null;
    } catch {
        return null;
    }
}

async function hasDirectFare(origin, destination, token) {
    const search = new URL('https://api.travelpayouts.com/aviasales/v3/prices_for_dates');
    search.search = new URLSearchParams({origin, destination, one_way: 'true', direct: 'true', currency: 'krw', sorting: 'price', limit: '1'});
    for (let attempt = 0; attempt < 3; attempt += 1) {
        const apiResponse = await fetch(search, {
            headers: {'X-Access-Token': token, 'Accept-Encoding': 'gzip, deflate'},
            signal: AbortSignal.timeout(20000)
        });
        if (apiResponse.status === 429) {
            await new Promise(resolve => setTimeout(resolve, 1500 * (attempt + 1)));
            continue;
        }
        if (apiResponse.status === 401 || apiResponse.status === 403) throw new Error('Travelpayouts 인증 실패');
        const payload = await apiResponse.json().catch(() => ({}));
        return apiResponse.ok && Array.isArray(payload.data) && payload.data.length > 0;
    }
    throw new Error('Travelpayouts 요청 한도 초과');
}

async function buildRoutes() {
    const token = process.env.TRAVELPAYOUTS_TOKEN;
    if (!token || token === 'your_api_token') throw new Error('TRAVELPAYOUTS_TOKEN이 없어요.');
    const pairs = KOREAN_ORIGINS.flatMap(([origin]) => JAPAN_DESTINATION_CODES.map(destination => [origin, destination]));
    const found = new Map(KOREAN_ORIGINS.map(([origin]) => [origin, []]));
    let next = 0;
    let failures = 0;
    async function worker() {
        while (next < pairs.length) {
            const [origin, destination] = pairs[next++];
            try {
                if (await hasDirectFare(origin, destination, token)) found.get(origin).push(destination);
            } catch (error) {
                failures += 1;
                if (/인증/.test(error.message)) throw error;
            }
        }
    }
    await Promise.all(Array.from({length: 6}, worker));
    if (failures > pairs.length / 4) throw new Error(`노선 확인 요청 ${failures}건이 실패했어요.`);
    const origins = KOREAN_ORIGINS
        .map(([code, name]) => ({code, name, destinations: JAPAN_DESTINATION_CODES.filter(item => found.get(code).includes(item))}))
        .filter(item => item.destinations.length);
    if (!origins.length) throw new Error('확인된 노선이 없어요.');
    return {source: 'Travelpayouts', updatedAt: new Date().toISOString(), origins};
}

function refreshRoutes() {
    if (routesBuild) return routesBuild;
    routesBuild = buildRoutes()
        .then(data => {
            routesData = data;
            fs.mkdirSync(path.dirname(ROUTES_CACHE_FILE), {recursive: true});
            fs.writeFileSync(ROUTES_CACHE_FILE, JSON.stringify(data, null, 2));
            console.log(`한일 직항 노선 갱신 완료: 출발 공항 ${data.origins.length}곳`);
            return data;
        })
        .catch(error => {
            console.warn(`한일 직항 노선을 갱신하지 못했어요: ${error.message}`);
            return routesData;
        })
        .finally(() => { routesBuild = null; });
    return routesBuild;
}

async function getRoutes() {
    if (!routesData) routesData = readRoutesFile(ROUTES_CACHE_FILE) || readRoutesFile(ROUTES_SEED_FILE);
    const stale = !routesData || Date.now() - Date.parse(routesData.updatedAt || 0) > ROUTES_TTL_MS;
    if (stale) {
        const building = refreshRoutes();
        // 저장된 목록이 하나도 없을 때만 갱신이 끝날 때까지 기다려요.
        if (!routesData) return building;
    }
    return routesData;
}

async function searchFlights(url, response) {
    const origin = (url.searchParams.get('origin') || '').toUpperCase();
    const destination = (url.searchParams.get('destination') || '').toUpperCase();
    const departureDate = url.searchParams.get('departureDate') || '';
    const returnDate = url.searchParams.get('returnDate') || '';
    const adults = Number(url.searchParams.get('adults') || 1);
    const oneWay = url.searchParams.get('tripType') === 'oneway';
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!/^[A-Z]{3}$/.test(origin) || !/^[A-Z]{3}$/.test(destination) || !datePattern.test(departureDate) || (!oneWay && !datePattern.test(returnDate)) || !Number.isInteger(adults) || adults < 1 || adults > 9) {
        return json(response, 400, {error: '출발·도착 공항, 여행 날짜, 인원을 확인해 주세요.'});
    }
    if (!oneWay && returnDate < departureDate) return json(response, 400, {error: '귀국일은 출발일 이후로 선택해 주세요.'});

    const token = process.env.TRAVELPAYOUTS_TOKEN;
    if (!token || token === 'your_api_token') {
        return json(response, 503, {error: 'Travelpayouts API 토큰을 설정해야 운임을 검색할 수 있어요. .env.example을 참고해 .env에 TRAVELPAYOUTS_TOKEN을 넣고 서버를 다시 시작해 주세요.'});
    }

    const NEARBY_DAYS = 7;
    const dayDiff = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 86400000);
    const localDate = value => String(value || '').slice(0, 10);

    async function fetchPrices(departureAt, returnAt) {
        const search = new URL('https://api.travelpayouts.com/aviasales/v3/prices_for_dates');
        const params = new URLSearchParams({
            origin,
            destination,
            departure_at: departureAt,
            one_way: String(oneWay),
            direct: 'false',
            currency: 'krw',
            market: 'kr',
            sorting: 'price',
            unique: 'false',
            limit: '200',
            page: '1'
        });
        if (!oneWay) params.set('return_at', returnAt);
        search.search = params;
        const apiResponse = await fetch(search, {
            headers: {'X-Access-Token': token, 'Accept-Encoding': 'gzip, deflate'},
            signal: AbortSignal.timeout(20000)
        });
        const payload = await apiResponse.json().catch(() => ({}));
        if (apiResponse.status === 401 || apiResponse.status === 403) {
            throw Object.assign(new Error('Travelpayouts 인증에 실패했어요. .env의 TRAVELPAYOUTS_TOKEN을 확인해 주세요.'), {status: 502});
        }
        if (!apiResponse.ok || payload.success === false) {
            throw Object.assign(new Error(apiResponse.status === 400
                ? '선택한 노선이나 날짜로 검색하지 못했어요. 다른 날짜나 공항을 선택해 주세요.'
                : '항공권 제공처에서 검색을 완료하지 못했어요. 잠시 후 다시 시도해 주세요.'), {status: apiResponse.status === 400 ? 422 : 502});
        }
        return {items: Array.isArray(payload.data) ? payload.data : [], currency: String(payload.currency || 'krw').toUpperCase()};
    }

    try {
        let dateMatch = 'exact';
        let {items, currency} = await fetchPrices(departureDate, oneWay ? '' : returnDate);

        if (!items.length) {
            // 정확한 날짜 조합의 캐시 운임이 없으면 출발·귀국 달 전체에서 가까운 날짜를 찾아요.
            dateMatch = 'nearby';
            const monthly = await fetchPrices(departureDate.slice(0, 7), oneWay ? '' : returnDate.slice(0, 7));
            currency = monthly.currency;
            items = monthly.items
                .map(item => {
                    const outGap = dayDiff(localDate(item.departure_at), departureDate);
                    const backGap = oneWay ? 0 : dayDiff(localDate(item.return_at), returnDate);
                    return {item, outGap, backGap, distance: Math.abs(outGap) + Math.abs(backGap)};
                })
                .filter(entry => Number.isFinite(entry.distance)
                    && Math.abs(entry.outGap) <= NEARBY_DAYS && Math.abs(entry.backGap) <= NEARBY_DAYS
                    && (oneWay || localDate(entry.item.return_at) >= localDate(entry.item.departure_at)))
                .sort((a, b) => a.distance - b.distance || Number(a.item.price) - Number(b.item.price))
                .slice(0, 20)
                .map(entry => entry.item);
        }

        const offers = items
            .map((item, index) => ({
                ...normalizeOffer(item, index, currency),
                exactDates: localDate(item.departure_at) === departureDate && (oneWay || localDate(item.return_at) === returnDate)
            }))
            .filter(item => item.amount > 0)
            // 1인 운임이므로 인원수만큼 곱해 총액으로 보여줘요.
            .map(item => ({...item, amount: item.amount * adults}));
        return json(response, 200, {source: 'Travelpayouts', cached: true, tripType: oneWay ? 'oneway' : 'round', dateMatch, nearbyDays: NEARBY_DAYS, searchedAt: new Date().toISOString(), offers});
    } catch (error) {
        return json(response, error.status || 503, {error: error.status ? error.message : '항공권 제공처에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.'});
    }
}

const contentTypes = {'.json': 'application/json; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml'};
const server = http.createServer(async (request, response) => {
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    if (url.pathname === '/auth/google' && request.method === 'GET') {
        if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) return redirect(response, '/?login=not-configured');
        const state = crypto.randomBytes(32).toString('hex');
        oauthStates.set(state, Date.now() + 10 * 60 * 1000);
        setCookie(response, 'yj_oauth_state', state, 600);
        const googleUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
        googleUrl.search = new URLSearchParams({
            client_id: GOOGLE_CLIENT_ID,
            redirect_uri: GOOGLE_REDIRECT_URI,
            response_type: 'code',
            scope: 'openid email profile',
            state,
            prompt: 'select_account'
        });
        return redirect(response, googleUrl.toString());
    }
    if (url.pathname === '/auth/google/callback' && request.method === 'GET') {
        const cookies = parseCookies(request);
        const state = url.searchParams.get('state') || '';
        const stateExpiry = oauthStates.get(state);
        oauthStates.delete(state);
        setCookie(response, 'yj_oauth_state', '', 0);
        if (url.searchParams.has('error') || !state || cookies.yj_oauth_state !== state || !stateExpiry || stateExpiry < Date.now()) {
            return redirect(response, '/?login=failed');
        }
        if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) return redirect(response, '/?login=not-configured');

        try {
            const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
                method: 'POST',
                headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                body: new URLSearchParams({
                    code: url.searchParams.get('code') || '',
                    client_id: GOOGLE_CLIENT_ID,
                    client_secret: GOOGLE_CLIENT_SECRET,
                    redirect_uri: GOOGLE_REDIRECT_URI,
                    grant_type: 'authorization_code'
                }),
                signal: AbortSignal.timeout(15000)
            });
            const tokenPayload = await tokenResponse.json().catch(() => ({}));
            if (!tokenResponse.ok || !tokenPayload.access_token) throw new Error('Google token exchange failed');

            const userResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
                headers: {Authorization: `Bearer ${tokenPayload.access_token}`},
                signal: AbortSignal.timeout(15000)
            });
            const user = await userResponse.json().catch(() => ({}));
            if (!userResponse.ok || !user.sub || !user.email || user.email_verified !== true) throw new Error('Google profile lookup failed');

            const sessionId = crypto.randomBytes(32).toString('hex');
            sessions.set(sessionId, {
                user: {id: user.sub, name: user.name || user.given_name || 'Google 사용자', email: user.email, picture: user.picture || ''},
                expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
            });
            setCookie(response, 'yj_session', sessionId, 7 * 24 * 60 * 60);
            return redirect(response, '/');
        } catch (error) {
            console.error('Google login failed:', error.message);
            return redirect(response, '/?login=failed');
        }
    }
    if (url.pathname === '/api/session' && request.method === 'GET') {
        return json(response, 200, {user: sessionUser(request)});
    }
    if (url.pathname === '/api/me/saved-destinations') return handleSavedDestinations(request, response);
    if (url.pathname === '/api/me/benefits') return handleBenefits(request, response);
    if (url.pathname === '/api/me/saved-flights') return handleSavedFlights(request, response);
    if (url.pathname === '/api/me' && request.method === 'DELETE') return handleDeleteAccount(request, response);
    if (url.pathname === '/auth/logout' && request.method === 'POST') {
        const sessionId = parseCookies(request).yj_session;
        if (sessionId) sessions.delete(sessionId);
        setCookie(response, 'yj_session', '', 0);
        return json(response, 200, {ok: true});
    }
    if (url.pathname === '/api/flights' && request.method === 'GET') return searchFlights(url, response);
    if (url.pathname === '/api/routes' && request.method === 'GET') {
        const data = await getRoutes();
        return data ? json(response, 200, data) : json(response, 503, {error: '노선 정보를 불러오지 못했어요.'});
    }
    if (url.pathname.startsWith('/api/')) return json(response, 404, {error: 'API 경로를 찾을 수 없어요.'});
    if (request.method !== 'GET' && request.method !== 'HEAD') return json(response, 405, {error: '지원하지 않는 요청이에요.'});

    let pathname;
    try { pathname = decodeURIComponent(url.pathname); }
    catch { return json(response, 400, {error: '잘못된 경로입니다.'}); }
    if (pathname === '/') pathname = '/index.html';
    const filePath = path.resolve(ROOT, `.${pathname}`);
    const relative = path.relative(ROOT, filePath);
    if (relative.startsWith('..') || path.isAbsolute(relative) || path.basename(filePath).startsWith('.')) {
        response.writeHead(403); return response.end('Forbidden');
    }
    const allowedFiles = new Set(['index.html', 'app.js', 'style.css', 'routes-kr-jp.json']);
    const type = contentTypes[path.extname(filePath).toLowerCase()];
    if (!type || !allowedFiles.has(path.basename(filePath))) { response.writeHead(404); return response.end('Not found'); }
    fs.readFile(filePath, (error, contents) => {
        if (error) { response.writeHead(404); return response.end('Not found'); }
        response.writeHead(200, {'Content-Type': type, 'X-Content-Type-Options': 'nosniff'});
        response.end(request.method === 'HEAD' ? undefined : contents);
    });
});

if (process.argv.includes('--build-routes')) {
    // npm run build-routes: 저장소에 함께 올리는 기본 노선 파일(routes-kr-jp.json)을 새로 만들어요.
    buildRoutes()
        .then(data => {
            fs.writeFileSync(ROUTES_SEED_FILE, `${JSON.stringify(data, null, 2)}\n`);
            console.log(`routes-kr-jp.json 저장 완료: ${data.origins.map(item => `${item.code} ${item.destinations.length}곳`).join(', ')}`);
        })
        .catch(error => {
            console.error(error.message);
            process.exitCode = 1;
        });
} else {
    server.listen(PORT, () => {
        console.log(`요리미치 개발 서버 실행 중: http://localhost:${PORT}`);
        getRoutes().catch(() => {});
    });
}
