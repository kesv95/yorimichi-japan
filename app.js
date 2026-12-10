const destinations = [
    {
        name: '도쿄',
        region: '칸토 · 일본',
        desc: '익숙한 듯 새로운 도시의 발견',
        tags: ['도시 산책', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.9', image: 'photo-1741920852881-5284c70305bd'
    },
    {
        name: '교토',
        region: '칸사이 · 일본',
        desc: '골목마다 만나는 오래된 풍경',
        tags: ['감성 소도시', '문화'],
        cat: ['감성', '도시'],
        rating: '4.9', image: 'photo-1595894427194-998804656179'
    },
    {
        name: '삿포로',
        region: '홋카이도 · 일본',
        desc: '맛있는 계절을 찾아 떠나는 곳',
        tags: ['미식 여행', '자연·온천'],
        cat: ['미식', '자연'],
        rating: '4.8', image: 'photo-1707745798783-056675fcee15'
    },
    {
        name: '카나자와',
        region: '호쿠리쿠 · 일본',
        desc: '차분한 전통과 감성의 도시',
        tags: ['감성 소도시', '문화'],
        cat: ['감성', '도시'],
        rating: '4.8', image: 'photo-1716290285309-540022da70d7'
    },
    {
        name: '오사카',
        region: '칸사이 · 일본',
        desc: '먹고 걷고 웃는 활기찬 하루',
        tags: ['미식 여행', '도시 산책'],
        cat: ['미식', '도시'],
        rating: '4.8', image: 'photo-1570026621449-09c2b45cfe7d'
    },
    {
        name: '하코네',
        region: '칸토 · 일본',
        desc: '온천에 몸을 맡기는 느린 여행',
        tags: ['자연·온천', '휴식'],
        cat: ['자연'],
        rating: '4.7', image: 'photo-1677318059807-58cb4878df0f'
    },
    {
        name: '후쿠오카',
        region: '큐슈 · 일본',
        desc: '가까워서 더 좋은 미식 여행',
        tags: ['미식 여행', '도시 산책'],
        cat: ['미식', '도시'],
        rating: '4.8', image: 'photo-1605472758900-3d101aaf980b'
    },
    {
        name: '타카야마',
        region: '기후 · 일본',
        desc: '산골 마을의 소박한 정취',
        tags: ['감성 소도시', '자연·온천'],
        cat: ['감성', '자연'],
        rating: '4.7', image: 'photo-1676917349790-adde3abfbde5'
    },
    {
        name: '나고야',
        region: '중부 · 일본',
        desc: '도시의 편리함과 깊은 미식',
        tags: ['도시 산책', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.7',
        image: 'photo-1661054782263-a9cc56a4e565'
    },
    {
        name: '오키나와',
        region: '오키나와 · 일본',
        desc: '에메랄드빛 바다와 섬의 여유',
        tags: ['바다·휴양', '자연'],
        cat: ['자연'],
        rating: '4.8',
        image: 'photo-1593297444546-36bdb478ed5d'
    },
    {
        name: '나가사키',
        region: '큐슈 · 일본',
        desc: '이국적인 항구 도시의 풍경',
        tags: ['감성 소도시', '문화'],
        cat: ['감성', '도시'],
        rating: '4.7',
        image: 'photo-1646657508506-615eb18f863e'
    },
    {
        name: '히로시마',
        region: '주고쿠 · 일본',
        desc: '역사와 바다 풍경이 머무는 곳',
        tags: ['문화', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.7',
        image: 'photo-1706430902291-c83ba35f6106'
    },
    {
        name: '센다이',
        region: '토호쿠 · 일본',
        desc: '초록이 짙은 토호쿠의 관문',
        tags: ['도시 산책', '자연'],
        cat: ['도시', '자연'],
        rating: '4.6',
        image: 'photo-1734018959323-b409c07ad6df'
    },
    {
        name: '고베',
        region: '칸사이 · 일본',
        desc: '바다와 산 사이를 걷는 항구 도시',
        tags: ['도시 산책', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.7',
        image: 'photo-1756007847818-0fa0e3f44899'
    },
    {
        name: '나라',
        region: '칸사이 · 일본',
        desc: '사슴과 고즈넉한 사찰의 도시',
        tags: ['문화', '감성 소도시'],
        cat: ['감성', '도시'],
        rating: '4.7',
        image: 'photo-1756617964176-bfc4bfa79346'
    },
    {
        name: '마츠야마',
        region: '시코쿠 · 일본',
        desc: '오래된 온천과 여유로운 골목',
        tags: ['자연·온천', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.6',
        image: 'photo-1576013551627-0cc20b96c2a7'
    },
    {
        name: '쿠마모토',
        region: '큐슈 · 일본',
        desc: '성곽과 아소의 자연을 만나는 여행',
        tags: ['문화', '자연·온천'],
        cat: ['자연', '도시'],
        rating: '4.6',
        image: 'photo-1748877637317-b3733dd156a3'
    },
    {
        name: '요코하마',
        region: '칸토 · 일본',
        desc: '항구 야경과 세련된 산책 코스',
        tags: ['도시 산책', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.7',
        image: 'photo-1684058691313-003b4c766795'
    },
    {
        name: '카고시마',
        region: '큐슈 · 일본',
        desc: '화산 풍경과 따뜻한 온천의 도시',
        tags: ['자연·온천', '미식 여행'],
        cat: ['자연', '미식'],
        rating: '4.6',
        image: 'photo-1704686508379-8ee92cad45f6'
    },
    {
        name: '아오모리',
        region: '토호쿠 · 일본',
        desc: '사계절 자연과 지역 먹거리 여행',
        tags: ['자연', '미식 여행'],
        cat: ['자연', '미식'],
        rating: '4.6',
        image: 'photo-1774287316638-a64c4de0149b'
    },
    {
        name: '아사히카와',
        region: '홋카이도 · 일본',
        desc: '설경과 동물원, 비에이 여행의 거점',
        tags: ['자연', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.6',
        image: 'photo-1673750352014-38a27c6bf00c'
    },
    {
        name: '하코다테',
        region: '홋카이도 · 일본',
        desc: '항구 야경과 아침 시장이 매력적인 곳',
        tags: ['미식 여행', '감성 소도시'],
        cat: ['미식', '감성'],
        rating: '4.7',
        image: 'photo-1789659349523-69a1c400e367'
    },
    {
        name: '오비히로',
        region: '홋카이도 · 일본',
        desc: '광활한 초원과 홋카이도 로컬 미식',
        tags: ['자연', '미식 여행'],
        cat: ['자연', '미식'],
        rating: '4.5',
        image: 'photo-1470252649378-9c29740c9fa8'
    },
    {
        name: '시즈오카',
        region: '중부 · 일본',
        desc: '후지산 전망과 차밭을 즐기는 여행',
        tags: ['자연', '도시 산책'],
        cat: ['자연', '도시'],
        rating: '4.6',
        image: 'photo-1671372954216-a1ed945642cd'
    },
    {
        name: '오카야마',
        region: '주고쿠 · 일본',
        desc: '정원 산책과 구라시키 운하 거리',
        tags: ['감성 소도시', '문화'],
        cat: ['감성', '도시'],
        rating: '4.6',
        image: 'photo-1562887059-f11cd4f5e989'
    },
    {
        name: '니가타',
        region: '중부 · 일본',
        desc: '바다와 산, 쌀과 사케를 만나는 곳',
        tags: ['미식 여행', '자연'],
        cat: ['미식', '자연'],
        rating: '4.6',
        image: 'photo-1672892544518-c5b64d7899f9'
    },
    {
        name: '기타큐슈',
        region: '큐슈 · 일본',
        desc: '레트로 항구와 야경 산책 코스',
        tags: ['도시 산책', '미식 여행'],
        cat: ['도시', '미식'],
        rating: '4.5',
        image: 'photo-1567006166612-901644a89cb8'
    },
    {
        name: '다카마쓰',
        region: '시코쿠 · 일본',
        desc: '사누키 우동과 예술섬으로 떠나요',
        tags: ['미식 여행', '감성 소도시'],
        cat: ['미식', '감성'],
        rating: '4.6',
        image: 'photo-1696329938280-5eb678dd4202'
    },
    {
        name: '오이타',
        region: '큐슈 · 일본',
        desc: '벳푸와 유후인으로 이어지는 온천 여행',
        tags: ['자연·온천', '휴식'],
        cat: ['자연'],
        rating: '4.7',
        image: 'photo-1624517607060-b0bfafdb19a9'
    },
    {
        name: '미야자키',
        region: '큐슈 · 일본',
        desc: '따뜻한 남쪽 바다와 신화의 풍경',
        tags: ['바다·휴양', '자연'],
        cat: ['자연'],
        rating: '4.6',
        image: 'photo-1510414842594-a61c69b5ae57'
    },
    {
        name: '이시가키',
        region: '오키나와 · 일본',
        desc: '산호 바다와 섬마을의 여유',
        tags: ['바다·휴양', '자연'],
        cat: ['자연'],
        rating: '4.8',
        image: 'photo-1500375592092-40eb2168fd21'
    },
    {
        name: '시모지시마',
        region: '오키나와 · 일본',
        desc: '투명한 바다와 작은 섬의 휴식',
        tags: ['바다·휴양', '자연'],
        cat: ['자연'],
        rating: '4.7',
        image: 'photo-1593297444546-36bdb478ed5d'
    },
    {
        name: '아키타',
        region: '토호쿠 · 일본',
        desc: '온천과 눈 덮인 산촌 풍경',
        tags: ['자연·온천', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.6',
        image: 'photo-1707090061775-5217dcaad6f0'
    },
    {
        name: '도야마',
        region: '호쿠리쿠 · 일본',
        desc: '알프스 산맥과 바다의 절경',
        tags: ['자연', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.6',
        image: 'photo-1470252649378-9c29740c9fa8'
    },
    {
        name: '요나고',
        region: '주고쿠 · 일본',
        desc: '돗토리 사구와 온천을 함께 즐겨요',
        tags: ['자연·온천', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.5',
        image: 'photo-1574767514030-d31490c7b27a'
    },
    {
        name: '사가',
        region: '큐슈 · 일본',
        desc: '도자기 마을과 온천의 소도시 여행',
        tags: ['감성 소도시', '자연·온천'],
        cat: ['감성', '자연'],
        rating: '4.5',
        image: 'photo-1739177450957-1d638b3bec30'
    },
    {
        name: '도쿠시마',
        region: '시코쿠 · 일본',
        desc: '소용돌이 바다와 산골 예술 마을',
        tags: ['자연', '감성 소도시'],
        cat: ['자연', '감성'],
        rating: '4.5',
        image: 'photo-1776101419330-3c8a00bfa067'
    }
];
const imageUrl = image => image.startsWith('http') ? image : 'https://images.unsplash.com/' + image + '?auto=format&fit=crop&w=720&q=78';

// Swiper-powered destination hero: swipe enabled, autoplay every 3 seconds.
(() => {
    const container = document.querySelector('#heroSwiper');
    const slides = document.querySelector('#heroSlides');
    if (!container || !slides || typeof Swiper === 'undefined') return;

    const title = document.querySelector('.art-label b');
    const caption = document.querySelector('.art-label small');
    const shuffle = items => {
        const shuffled = [...items];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };
    const batchSize = Math.min(8, destinations.length);
    const chooseBatch = excluded => shuffle(destinations.filter(destination => !excluded.has(destination.name))).slice(0, batchSize);
    let heroDestinations = chooseBatch(new Set());
    const updateHeroSlides = swiper => {
        swiper.slides.forEach(slide => {
            const index = Number(slide.getAttribute('data-swiper-slide-index'));
            const destination = heroDestinations[index];
            const image = slide.querySelector('.hero-slide-image');
            if (!destination || !image) return;
            image.onerror = () => {
                image.onerror = null;
                image.src = imageUrl('photo-1646657508506-615eb18f863e');
            };
            image.src = imageUrl(destination.image).replace('w=720', 'w=1100');
            image.alt = `일본 ${destination.name} 여행 사진`;
        });
    };
    const initialIndex = 0;
    slides.innerHTML = heroDestinations.map((destination, index) =>
        `<div class="swiper-slide"><img class="hero-slide-image" src="${imageUrl(destination.image).replace('w=720', 'w=1100')}" alt="일본 ${destination.name} 여행 사진" loading="${index === initialIndex ? 'eager' : 'lazy'}"></div>`
    ).join('');
    slides.querySelectorAll('.hero-slide-image').forEach(image => {
        image.onerror = () => {
            image.onerror = null;
            image.src = imageUrl('photo-1646657508506-615eb18f863e');
        };
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroSwiper = new Swiper(container, {
        initialSlide: initialIndex,
        loop: true,
        effect: 'fade',
        fadeEffect: {mode: 'cross-fade'},
        speed: 850,
        grabCursor: true,
        autoplay: reduceMotion ? false : {delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true},
        pagination: {el: '#heroSwiper .swiper-pagination', clickable: true},
        on: {
            init: swiper => {
                swiper.previousHeroIndex = swiper.realIndex;
            },
            slideChange: swiper => {
                if (swiper.previousHeroIndex === batchSize - 1 && swiper.realIndex === 0) {
                    const previousBatch = new Set(heroDestinations.map(destination => destination.name));
                    heroDestinations = chooseBatch(previousBatch);
                    updateHeroSlides(swiper);
                }
                swiper.previousHeroIndex = swiper.realIndex;
                const destination = heroDestinations[swiper.realIndex];
                if (!destination) return;
                title.textContent = destination.name;
                caption.textContent = destination.desc;
                container.setAttribute('aria-label', `${destination.name} 여행 사진`);
            }
        }
    });
    const pagination = container.querySelector('.swiper-pagination');
    pagination.addEventListener('click', event => {
        const bullet = event.target.closest('.swiper-pagination-bullet');
        if (!bullet) return;
        const bullets = Array.from(pagination.querySelectorAll('.swiper-pagination-bullet'));
        const dataIndex = bullet.getAttribute('data-bullet-index');
        const targetIndex = dataIndex === null ? bullets.indexOf(bullet) : Number(dataIndex);
        if (targetIndex >= 0) heroSwiper.slideToLoop(targetIndex);
    }, true);

    const initialDestination = heroDestinations[heroSwiper.realIndex];
    if (initialDestination) {
        title.textContent = initialDestination.name;
        caption.textContent = initialDestination.desc;
        container.setAttribute('aria-label', `${initialDestination.name} 여행 사진`);
    }
})();

const regionMeta = [
    {name: '홋카이도', position: [69, 10], color: '#5a9485', intro: '북쪽의 설경과 대자연'},
    {name: '토호쿠', position: [62, 25], color: '#78a478', intro: '온천과 사계절 풍경'},
    {name: '칸토', position: [57, 39], color: '#c99858', intro: '도쿄와 주변 도시 여행'},
    {name: '호쿠리쿠', position: [27, 47], color: '#7596b1', intro: '전통 거리와 알프스 전망'},
    {name: '중부', aliases: ['기후'], position: [56, 51], color: '#b083a0', intro: '후지산과 산악 도시'},
    {name: '칸사이', position: [38, 60], color: '#d17e65', intro: '역사와 미식의 중심지'},
    {name: '주고쿠', position: [24, 68], color: '#8b9b65', intro: '정원과 바다를 만나는 곳'},
    {name: '시코쿠', position: [43, 74], color: '#7c8faa', intro: '섬마을과 순례길의 여유'},
    {name: '큐슈', position: [22, 84], color: '#bf8757', intro: '온천과 항구 도시 여행'},
    {name: '오키나와', position: [29, 94], color: '#4f9eaa', intro: '푸른 바다와 섬의 휴식'}
];
const regionAccordion = document.querySelector('#regionAccordion');
const regionMapPoints = document.querySelector('#regionMapPoints');
let activeCategory = 'all';
let activeSearch = '';
let activePreset = null;
let activeRegion = null;
let recommendationNoteTimer;
const presetDestinations = {
    foodie: new Set(['도쿄', '삿포로', '센다이', '아키타', '나고야', '타카야마', '카나자와', '도야마', '오사카', '고베', '히로시마', '다카마츠', '후쿠오카', '나가사키', '쿠마모토', '미야자키', '카고시마', '오키나와']),
    solo: new Set(['도쿄', '오사카', '교토', '후쿠오카', '나고야', '삿포로', '요코하마', '카나자와']),
    onsen: new Set(['오이타', '카고시마', '삿포로', '아사히카와', '하코다테', '오비히로', '시즈오카', '고베', '타카야마', '마츠야마']),
    sakura: new Set(['도쿄', '교토', '삿포로', '센다이', '아키타', '아오모리', '니가타', '카나자와', '나고야', '오사카', '히로시마', '가고시마', '후쿠오카', '하코다테', '요코하마', '마츠야마', '쿠마모토', '나라']),
    nightview: new Set(['하코다테', '고베', '나가사키', '삿포로', '기타큐슈', '후쿠오카', '도쿄', '요코하마', '오사카', '나고야', '센다이', '아키타', '니가타', '카나자와', '교토', '나라', '히로시마', '다카마츠', '마츠야마', '쿠마모토', '카고시마'])
};
const presetDetails = {
    foodie: {
        query: '먹방 여행',
        tag: '먹방 여행 추천',
        note: '지역 먹거리로 알려진 현재 등록 도시 18곳이에요. 삿포로 징기스칸·스프카레, 센다이 규탄, 오사카 타코야키, 후쿠오카 라멘 등이 포함돼요.',
        message: '지역 먹거리가 유명한 여행지 18곳을 모았어요.'
    },
    solo: {
        query: '혼자 여행',
        tag: '혼자 여행 추천',
        note: '대중교통 접근성과 혼자 식사하기 편한 환경을 고려해 8개 도시를 골랐어요.',
        message: '혼자 여행하기 편한 8개 도시를 모았어요.'
    },
    onsen: {
        query: '온천 여행',
        tag: '온천 여행 추천',
        note: '홋카이도·시즈오카·오이타·가고시마·효고·기후·에히메와 연결되는 등록 여행지 10곳이에요. 군마는 현재 등록된 도시가 없어요.',
        message: '온천 여행지 10곳을 모았어요.'
    },
    sakura: {
        query: '벚꽃 여행',
        tag: '벚꽃 여행 추천',
        note: '일본관광청 벚꽃 안내와 사쿠라 명소 자료에서 확인되는 현재 등록 도시 18곳이에요.',
        message: '벚꽃 명소가 있는 여행지 18곳을 모았어요.'
    },
    nightview: {
        query: '야경 명소',
        tag: '야경 명소 추천',
        note: '일본 3대 야경과 야경 100선 등 공식 명소가 있는 현재 등록 도시 21곳이에요.',
        message: '야경 명소가 있는 여행지 21곳을 모았어요.'
    }
};

// 로그인한 회원이 저장한 여행지 이름. 서버(/api/me/saved-destinations)와 동기화해요.
let savedDestinations = [];
const savedDestinationNames = () => new Set(savedDestinations.map(item => item.name));

function cardMarkup(items) {
    const saved = savedDestinationNames();
    return items.map((d, i) => {
        const preset = presetDetails[activePreset];
        const tags = preset && presetDestinations[activePreset].has(d.name) ? [...d.tags, preset.tag] : d.tags;
        return '<article class="destination-card"><div class="card-img"><img class="destination-photo" src="' + imageUrl(d.image) + '" alt="' + d.name + ' 여행 사진" loading="lazy"><button class="like' + (saved.has(d.name) ? ' liked' : '') + '" aria-label="' + d.name + (saved.has(d.name) ? ' 저장 해제하기' : ' 저장하기') + '" aria-pressed="' + saved.has(d.name) + '" data-name="' + d.name + '">' + (saved.has(d.name) ? '♥' : '♡') + '</button><span class="card-distance">' + (i === 0 ? '✦ 지금 인기' : '✈ 인천에서 약 ' + (i + 1) + '시간') + '</span></div><div class="card-info"><div class="card-title"><b>' + d.name + '</b><span class="rating"><span>★</span> ' + d.rating + '</span></div><p>' + d.region + ' · ' + d.desc + '</p><div class="card-tags">' + tags.map(t => '<span>' + t + '</span>').join('') + '</div></div></article>';
    }).join('');
}

function currentDestinations() {
    return destinations.filter(d => {
        const matchesSearch = !activeSearch || d.name.toLowerCase().includes(activeSearch.toLowerCase());
        const matchesCategory = activeCategory === 'all' || d.cat.includes(activeCategory);
        const matchesPreset = !activePreset || presetDestinations[activePreset]?.has(d.name);
        return matchesSearch && matchesCategory && matchesPreset;
    });
}

function bindCardActions() {
    regionAccordion.querySelectorAll('.destination-photo').forEach(img => {
        img.onerror = () => {
            img.onerror = null;
            img.src = imageUrl('photo-1562887059-f11cd4f5e989');
        };
    });
    regionAccordion.querySelectorAll('.like').forEach(btn => btn.onclick = () => toggleSavedDestination(btn.dataset.name));
}

function renderRegionExplorer() {
    const visible = currentDestinations();
    document.querySelector('#destinationCount').textContent = visible.length;
    const recommendationNote = document.querySelector('#recommendationNote');
    clearTimeout(recommendationNoteTimer);
    recommendationNote.textContent = activePreset ? presetDetails[activePreset].note : '';
    recommendationNote.classList.toggle('is-visible', Boolean(activePreset));
    recommendationNote.setAttribute('aria-hidden', String(!activePreset));
    if (activePreset) recommendationNoteTimer = setTimeout(() => {
        recommendationNote.classList.remove('is-visible');
        recommendationNote.setAttribute('aria-hidden', 'true');
    }, 3000);
    regionMapPoints.innerHTML = regionMeta.map((region, index) => `<button class="region-map-point${activeRegion === region.name ? ' active' : ''}" type="button" data-region="${region.name}" style="--map-x:${region.position[0]}%;--map-y:${region.position[1]}%;--region-color:${region.color}" aria-pressed="${activeRegion === region.name}" aria-label="${index + 1}번 ${region.name} 권역 여행지 보기" title="${region.name} 여행지 보기"><span class="map-point-number">${index + 1}</span></button>`).join('');
    document.querySelector('#regionMapLegend').innerHTML = regionMeta.map((region, index) => `<button class="region-legend-item${activeRegion === region.name ? ' active' : ''}" type="button" data-region="${region.name}" style="--region-color:${region.color}" aria-pressed="${activeRegion === region.name}"><span class="region-legend-number">${index + 1}</span><span>${region.name}</span></button>`).join('');

    const groups = regionMeta.map(region => {
        const items = visible.filter(destination => {
            const prefecture = destination.region.split(' · ')[0];
            return prefecture === region.name || (region.aliases || []).includes(prefecture);
        });
        if (!items.length) return '';
        const expanded = activeRegion === region.name || (!activeRegion && Boolean(activeSearch || activePreset || activeCategory !== 'all'));
        const safeId = 'region-' + region.name;
        return `<section class="region-group${expanded ? ' expanded' : ''}" data-region-group="${region.name}">
            <button class="region-toggle" type="button" data-region="${region.name}" aria-expanded="${expanded}" aria-controls="${safeId}">
                <span class="region-toggle-main"><b>${region.name}</b><small>${region.intro}</small></span>
                <span class="region-toggle-count">${items.length}곳</span><span class="region-toggle-arrow" aria-hidden="true"></span>
            </button>
            <div class="region-content" id="${safeId}"${expanded ? '' : ' hidden'}><div class="destination-grid">${cardMarkup(items)}</div></div>
        </section>`;
    }).join('');
    regionAccordion.innerHTML = groups || '<div class="region-empty">조건에 맞는 여행지가 없어요. 도시명을 다시 확인해 주세요.</div>';
    bindCardActions();
}

function selectRegion(name) {
    activeRegion = activeRegion === name ? null : name;
    if (activeRegion) {
        activeCategory = 'all';
        activeSearch = '';
        activePreset = null;
        document.querySelector('#searchInput').value = '';
        document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === 'all'));
    }
    renderRegionExplorer();
}

function handleRegionSelection(event) {
    const button = event.target.closest('[data-region]');
    if (!button) return;
    const wasSelected = activeRegion === button.dataset.region;
    selectRegion(button.dataset.region);
    if (!wasSelected) requestAnimationFrame(() => {
        regionAccordion.querySelector(`[data-region-group="${button.dataset.region}"]`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    });
}

regionMapPoints.addEventListener('click', handleRegionSelection);
document.querySelector('#regionMapLegend').addEventListener('click', handleRegionSelection);
regionAccordion.addEventListener('click', event => {
    const button = event.target.closest('.region-toggle');
    if (button) selectRegion(button.dataset.region);
});

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.filter;
    activeSearch = '';
    activePreset = null;
    activeRegion = null;
    renderRegionExplorer();
}));

renderRegionExplorer();
const toastEl = document.querySelector('#toast');
let toastTimer;

function toast(message) {
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    toastEl.classList.remove('fade-out');
    toastEl.classList.add('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('fade-out');
    toastTimer = setTimeout(() => toastEl.classList.remove('show', 'fade-out'), 3000)
}

function findDestinations(q, shouldScroll = true, showEmptyToast = true) {
    activeSearch = q;
    activePreset = null;
    activeRegion = null;
    activeCategory = 'all';
    document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === 'all'));
    renderRegionExplorer();
    const found = currentDestinations();
    if (shouldScroll) document.querySelector('#discover').scrollIntoView({behavior: 'smooth'});
    if (q && !found.length && showEmptyToast) toast('검색 결과가 없어요. 도시명을 다시 입력해보세요.')
}

const searchInput = document.querySelector('#searchInput');

function submitSearch() {
    const query = searchInput.value.trim();
    if (activePreset && query === presetDetails[activePreset].query) {
        document.querySelector('#discover').scrollIntoView({behavior: 'smooth'});
        return;
    }
    findDestinations(query);
}

document.querySelector('#searchBtn').addEventListener('click', submitSearch);
searchInput.addEventListener('input', e => {
    findDestinations(e.target.value.trim(), false, false);
});
searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') submitSearch()
});
document.querySelectorAll('[data-search]').forEach(button => button.onclick = () => {
    const mode = button.dataset.searchMode;
    if (mode && presetDetails[mode]) {
        activePreset = mode;
        activeSearch = '';
        activeCategory = 'all';
        activeRegion = null;
        searchInput.value = presetDetails[mode].query;
        document.querySelectorAll('.filter').forEach(filter => filter.classList.toggle('active', filter.dataset.filter === 'all'));
        renderRegionExplorer();
        document.querySelector('#discover').scrollIntoView({behavior: 'smooth'});
        toast(presetDetails[mode].message);
    } else {
        searchInput.value = button.dataset.search;
        findDestinations(button.dataset.search);
    }
});
const places = [{
    name: '센소지',
    kind: '명소',
    meta: '도쿄에서 가장 오래된 사찰 · 무료',
    dist: '도보 4분',
    img: 'photo-1478436127897-769e1b3f0f36'
}, {
    name: '아사쿠사 우나테츠',
    kind: '맛집',
    meta: '장어덮밥 · 현지인 추천',
    dist: '도보 6분',
    img: 'photo-1579871494447-9811cf80d66c'
}, {
    name: '호텔 카나메',
    kind: '숙소',
    meta: '아사쿠사역 근처 · 1박 ₩89,000~',
    dist: '도보 8분',
    img: 'photo-1566073771259-6a8506099945'
}, {name: '스미다 공원', kind: '명소', meta: '강변 산책 · 벚꽃 명소', dist: '도보 9분', img: 'photo-1470252649378-9c29740c9fa8'}];
const placeList = document.querySelector('#placeList');

function drawPlaces(kind = 'all') {
    placeList.innerHTML = places.filter(p => kind === 'all' || p.kind === kind).map(p => `<div class="place-item"><div class="place-thumb" style="background-image:url('${imageUrl(p.img)}')"></div><div class="place-detail"><b>${p.name}</b><span>${p.meta}</span></div><span class="place-distance">${p.dist}</span></div>`).join('') || '<div class="place-item">표시할 장소가 없어요.</div>'
}

drawPlaces();
document.querySelectorAll('.place-tabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.place-tabs button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    drawPlaces(b.dataset.kind)
});
document.querySelectorAll('.map-pin').forEach(pin => pin.onclick = () => toast(`${pin.dataset.place} · 장소 정보를 살펴보세요.`));
document.querySelector('#locationBtn').onclick = () => {
    if (!navigator.geolocation) {
        toast('이 브라우저에서는 위치 기능을 사용할 수 없어요.');
        return
    }
    toast('위치 권한을 확인하고 있어요.');
    navigator.geolocation.getCurrentPosition(pos => {
        document.querySelector('#mapStatus').textContent = `내 위치 확인 · ${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`;
        toast('현재 위치를 확인했어요. 주변 장소를 찾아볼 수 있어요.')
    }, () => toast('위치를 확인하지 못했어요. 브라우저에서 위치 권한을 허용해 주세요.'), {timeout: 8000})
};
const benefitState = {
    fare: 189000,
    bags: 42000,
    bagEstimate: 42000,
    seats: 18000,
    fees: 4000,
    transport: 34000,
    hotel: 120000,
    hotelNeeded: false,
    originArea: 'seoul',
    transportMode: 'limousine',
    cardName: '신한카드 여행',
    cardRate: 5,
    cardCap: 9450,
    cardMinSpend: 0,
    cardCondition: '항공권 결제 시 할인 (예시 조건)',
    cardEligible: true,
    milesBalance: 2000,
    mileValue: 10,
    miles: 2000,
    pointsBalance: 0,
    pointValue: 1,
    points: 0
};
const benefitStorageKey = 'travelgyeol-benefit-profile';
try {
    const savedBenefits = JSON.parse(localStorage.getItem(benefitStorageKey) || 'null');
    if (savedBenefits && typeof savedBenefits === 'object') Object.assign(benefitState, savedBenefits);
} catch (error) {
    console.warn('저장된 혜택 설정을 불러오지 못했어요.', error);
}
const tripCostStorageKey = 'travelgyeol-trip-cost-profile';
try {
    const savedTripCosts = JSON.parse(localStorage.getItem(tripCostStorageKey) || 'null');
    if (savedTripCosts && typeof savedTripCosts === 'object') Object.assign(benefitState, savedTripCosts);
} catch (error) {
    console.warn('저장된 교통·숙박 설정을 불러오지 못했어요.', error);
}

function money(value) {
    return Math.round(value).toLocaleString('ko-KR')
}
function unitMoney(value) {
    return Number(value).toLocaleString('ko-KR', {maximumFractionDigits: 1});
}

function refreshTotal() {
    const cardDiscount = benefitState.cardEligible && benefitState.fare >= benefitState.cardMinSpend
        ? Math.min(Math.round(benefitState.fare * benefitState.cardRate / 100), benefitState.cardCap)
        : 0;
    const hotelCost = benefitState.hotelNeeded ? benefitState.hotel : 0;
    const beforeRewards = benefitState.fare + benefitState.bags + benefitState.seats + benefitState.fees + benefitState.transport + hotelCost - cardDiscount;
    const milesValue = Math.min(benefitState.miles, benefitState.milesBalance) * benefitState.mileValue;
    const pointsValue = Math.min(benefitState.points, benefitState.pointsBalance) * benefitState.pointValue;
    const rewardDiscount = Math.min(Math.max(0, beforeRewards), milesValue + pointsValue);
    const total = Math.max(0, beforeRewards - rewardDiscount);
    document.querySelector('#bagCost').textContent = `+ ₩ ${money(benefitState.bags)}`;
    document.querySelector('#seatCost').textContent = `+ ₩ ${money(benefitState.seats)}`;
    document.querySelector('#feeCost').textContent = `+ ₩ ${money(benefitState.fees)}`;
    document.querySelector('#transportCost').textContent = money(benefitState.transport);
    document.querySelector('#hotelCost').textContent = `+ ₩ ${money(hotelCost)}`;
    document.querySelector('#hotelStatus').textContent = benefitState.hotelNeeded ? '필요 선택 완료' : '필요 선택 시 반영';
    document.querySelector('#grandTotal').textContent = `₩ ${money(total)}`;
    document.querySelector('#cardDiscount').textContent = `− ₩ ${money(cardDiscount)}`;
    document.querySelector('#cardDiscountLabel').textContent = `${benefitState.cardName} ${benefitState.cardRate}% · 한도 ₩${money(benefitState.cardCap)} · 최소 ₩${money(benefitState.cardMinSpend)}`;
    document.querySelector('#cardConditionSummary').textContent = `조건: ${benefitState.cardCondition || '별도 조건 없음'}${benefitState.cardEligible ? '' : ' · 미충족으로 할인 미적용'}`;
    document.querySelector('#cardDiscount').closest('.cost-line').title = `조건: ${benefitState.cardCondition || '별도 조건 없음'} · 최소 결제 ₩${money(benefitState.cardMinSpend)}`;
    document.querySelector('#milesDiscount').textContent = `− ₩ ${money(rewardDiscount)}`;
    document.querySelector('#milesDiscountLabel').textContent = `${money(Math.min(benefitState.miles, benefitState.milesBalance))}마일 + ${money(Math.min(benefitState.points, benefitState.pointsBalance))}P (각 ₩${unitMoney(benefitState.mileValue)} / ₩${unitMoney(benefitState.pointValue)})`;
    const difference = 339000 - total;
    document.querySelector('#compareHint').innerHTML = difference >= 0
        ? `대한항공 직항 예시보다 <b>₩ ${money(difference)} 저렴해요</b>`
        : `대한항공 직항 예시보다 <b>₩ ${money(Math.abs(difference))} 비싸요</b>`;
}

const costInputs = {
    bagInput: 'bags', seatInput: 'seats', feeInput: 'fees', transportInput: 'transport',
    hotelInput: 'hotel', cardRateInput: 'cardRate', milesInput: 'miles', pointsInput: 'points'
};
let benefitSyncTimer = null;
function benefitProfile() {
    return {
        cardName: benefitState.cardName, cardRate: benefitState.cardRate, cardCap: benefitState.cardCap,
        cardMinSpend: benefitState.cardMinSpend, cardCondition: benefitState.cardCondition,
        cardEligible: benefitState.cardEligible,
        milesBalance: benefitState.milesBalance, mileValue: benefitState.mileValue, miles: benefitState.miles,
        pointsBalance: benefitState.pointsBalance, pointValue: benefitState.pointValue, points: benefitState.points
    };
}
function saveBenefitProfile() {
    const profile = {
        cardName: benefitState.cardName, cardRate: benefitState.cardRate, cardCap: benefitState.cardCap,
        cardMinSpend: benefitState.cardMinSpend, cardCondition: benefitState.cardCondition,
        cardEligible: benefitState.cardEligible,
        milesBalance: benefitState.milesBalance, mileValue: benefitState.mileValue, miles: benefitState.miles,
        pointsBalance: benefitState.pointsBalance, pointValue: benefitState.pointValue, points: benefitState.points
    };
    try { localStorage.setItem(benefitStorageKey, JSON.stringify(profile)); }
    catch (error) { toast('브라우저 저장 공간에 혜택을 저장하지 못했어요.'); }
    // 로그인한 회원은 계정에도 저장해요. 연속 입력은 잠시 모았다가 한 번에 보내요.
    clearTimeout(benefitSyncTimer);
    benefitSyncTimer = setTimeout(() => uploadBenefitsToAccount(), 800);
}

function syncBenefitForm(skipInputId = '') {
    document.querySelector('#profileCardName').value = benefitState.cardName;
    document.querySelector('#profileCardRate').value = benefitState.cardRate;
    document.querySelector('#profileCardCap').value = benefitState.cardCap;
    document.querySelector('#profileCardMin').value = benefitState.cardMinSpend;
    document.querySelector('#profileCardCondition').value = benefitState.cardCondition;
    document.querySelector('#profileCardEligible').checked = benefitState.cardEligible;
    document.querySelector('#profileMilesBalance').value = benefitState.milesBalance;
    document.querySelector('#profileMileValue').value = benefitState.mileValue;
    document.querySelector('#profilePointsBalance').value = benefitState.pointsBalance;
    document.querySelector('#profilePointValue').value = benefitState.pointValue;
    if (skipInputId !== 'cardRateInput') document.querySelector('#cardRateInput').value = benefitState.cardRate;
    if (skipInputId !== 'milesInput') document.querySelector('#milesInput').value = benefitState.miles;
    if (skipInputId !== 'pointsInput') document.querySelector('#pointsInput').value = benefitState.points;
    document.querySelector('#milesInput').max = benefitState.milesBalance;
    document.querySelector('#pointsInput').max = benefitState.pointsBalance;
    document.querySelector('#benefitSummary').textContent = `${benefitState.cardName} ${benefitState.cardRate}% 할인 · 카드 조건 ${benefitState.cardEligible ? '충족' : '미충족'} · ${money(benefitState.milesBalance)}마일 · ${money(benefitState.pointsBalance)}포인트`;
}

Object.entries(costInputs).forEach(([id, key]) => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => {
        const value = Number(input.value);
        const max = key === 'cardRate' ? 100 : Number.MAX_SAFE_INTEGER;
        const balance = key === 'miles' ? benefitState.milesBalance : key === 'points' ? benefitState.pointsBalance : max;
        benefitState[key] = Number.isFinite(value) ? Math.min(max, balance, Math.max(0, value)) : 0;
        if (key === 'bags') benefitState.bagEstimate = benefitState.bags;
        if (key === 'transport' || key === 'hotel') saveTripCostProfile();
        if (key === 'cardRate' || key === 'miles' || key === 'points') {
            syncBenefitForm(id);
            saveBenefitProfile();
        }
        refreshTotal();
    });
});

const transportAreas = {seoul: '서울', gyeonggi: '경기', incheon: '인천', other: '그 외 지역'};
const transportModes = {arex: '공항철도', limousine: '공항 리무진', car: '자가용', taxi: '택시·호출차량', manual: '직접 입력'};
function saveTripCostProfile() {
    const profile = {
        originArea: benefitState.originArea, transportMode: benefitState.transportMode,
        transport: benefitState.transport, hotel: benefitState.hotel, hotelNeeded: benefitState.hotelNeeded
    };
    try { localStorage.setItem(tripCostStorageKey, JSON.stringify(profile)); }
    catch (error) { console.warn('교통·숙박 설정을 저장하지 못했어요.', error); }
}
const transportEstimates = {
    arex: {seoul: 28000, gyeonggi: 40000, incheon: 16000, other: 65000},
    limousine: {seoul: 34000, gyeonggi: 46000, incheon: 24000, other: 75000},
    car: {seoul: 30000, gyeonggi: 48000, incheon: 25000, other: 85000},
    taxi: {seoul: 120000, gyeonggi: 150000, incheon: 90000, other: 220000}
};
function updateTransportEstimate(usePreset = true) {
    benefitState.originArea = document.querySelector('#originArea').value;
    benefitState.transportMode = document.querySelector('#transportMode').value;
    if (usePreset && benefitState.transportMode !== 'manual') {
        benefitState.transport = transportEstimates[benefitState.transportMode][benefitState.originArea];
        document.querySelector('#transportInput').value = benefitState.transport;
    }
    const airport = document.querySelector('#originAirport').value;
    const label = document.querySelector('#transportCostLabel');
    const small = document.createElement('small');
    small.textContent = `${transportAreas[benefitState.originArea]} · ${transportModes[benefitState.transportMode]} · ${airport} 왕복 추정`;
    label.replaceChildren('공항 교통비 ', small);
    saveTripCostProfile();
    refreshTotal();
}
document.querySelector('#originArea').addEventListener('change', () => updateTransportEstimate());
document.querySelector('#transportMode').addEventListener('change', () => updateTransportEstimate());
document.querySelector('#originAirport').addEventListener('change', () => updateTransportEstimate(false));
document.querySelector('#hotelNeededInput').addEventListener('change', event => {
    benefitState.hotelNeeded = event.target.checked;
    document.querySelector('#hotelInput').disabled = !benefitState.hotelNeeded;
    saveTripCostProfile();
    refreshTotal();
});
document.querySelector('#originArea').value = benefitState.originArea;
document.querySelector('#transportMode').value = benefitState.transportMode;
document.querySelector('#transportInput').value = benefitState.transport;
document.querySelector('#hotelInput').value = benefitState.hotel;
document.querySelector('#hotelNeededInput').checked = benefitState.hotelNeeded;
document.querySelector('#hotelInput').disabled = !benefitState.hotelNeeded;
updateTransportEstimate(false);
['milesInput', 'pointsInput'].forEach(id => document.querySelector(`#${id}`).addEventListener('change', () => {
    const key = id === 'milesInput' ? 'miles' : 'points';
    const balance = key === 'miles' ? benefitState.milesBalance : benefitState.pointsBalance;
    benefitState[key] = Math.min(balance, Math.max(0, Number(document.querySelector(`#${id}`).value) || 0));
    document.querySelector(`#${id}`).value = benefitState[key];
    syncBenefitForm(id);
    saveBenefitProfile();
    refreshTotal();
}));

const benefitDialog = document.querySelector('#benefitDialog');
const profileFields = {
    profileCardName: ['cardName', value => value.trim() || '내 카드'],
    profileCardRate: ['cardRate', value => Math.min(100, Math.max(0, Number(value) || 0))],
    profileCardCap: ['cardCap', value => Math.max(0, Number(value) || 0)],
    profileCardMin: ['cardMinSpend', value => Math.max(0, Number(value) || 0)],
    profileCardCondition: ['cardCondition', value => value.trim()],
    profileCardEligible: ['cardEligible', value => value === 'true'],
    profileMilesBalance: ['milesBalance', value => Math.max(0, Number(value) || 0)],
    profileMileValue: ['mileValue', value => Math.max(0, Number(value) || 0)],
    profilePointsBalance: ['pointsBalance', value => Math.max(0, Number(value) || 0)],
    profilePointValue: ['pointValue', value => Math.max(0, Number(value) || 0)]
};
function openBenefitDialog(focusId) {
    syncBenefitForm();
    benefitDialog.showModal();
    if (focusId) document.querySelector(`#${focusId}`).focus();
}
document.querySelector('#benefitForm').addEventListener('submit', event => {
    event.preventDefault();
    Object.entries(profileFields).forEach(([id, [key, convert]]) => {
        const field = document.getElementById(id);
        benefitState[key] = convert(field.type === 'checkbox' ? String(field.checked) : field.value);
    });
    benefitState.miles = Math.min(benefitState.miles, benefitState.milesBalance);
    benefitState.points = Math.min(benefitState.points, benefitState.pointsBalance);
    syncBenefitForm();
    saveBenefitProfile();
    refreshTotal();
    benefitDialog.close();
    toast('카드·마일리지·포인트 혜택을 저장했어요.');
});
document.querySelector('#closeBenefitDialog').onclick = () => benefitDialog.close();
document.querySelector('#cancelBenefitDialog').onclick = () => benefitDialog.close();
benefitDialog.addEventListener('click', event => { if (event.target === benefitDialog) benefitDialog.close(); });

function isOneWayTrip() {
    return document.querySelector('input[name="tripType"]:checked')?.value === 'oneway';
}
function updateDateSummary() {
    const outbound = document.querySelector('#outboundDate').value;
    const inbound = document.querySelector('#inboundDate').value;
    const format = value => {
        const [, month, day] = value.split('-').map(Number);
        return `${month}월 ${day}일`;
    };
    if (outbound && isOneWayTrip()) {
        document.querySelector('#dateSummary').textContent = `${format(outbound)} 출발 · 편도`;
        return;
    }
    if (!outbound || !inbound) return;
    document.querySelector('#dateSummary').textContent = `${format(outbound)} — ${format(inbound)}`;
}
function updateFlightRouteSummary() {
    const originName = document.querySelector('#originAirport').selectedOptions[0].textContent.split(' (')[0];
    const destination = destinationAirportSelect.selectedOptions[0];
    const city = destination?.dataset.city || destination?.textContent || '일본';
    document.querySelector('#flightRouteSummary').replaceChildren(
        Object.assign(document.createElement('span'), {className: 'live-dot'}),
        ` ${originName} ${isOneWayTrip() ? '→' : '↔'} ${city} · ${isOneWayTrip() ? '편도' : '왕복'} ${document.querySelector('#adultCount').value || 1}인 기준`
    );
}
function dateInputValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
const outboundDateInput = document.querySelector('#outboundDate');
const inboundDateInput = document.querySelector('#inboundDate');
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayValue = dateInputValue(today);
outboundDateInput.min = todayValue;
inboundDateInput.min = todayValue;
if (!outboundDateInput.value) outboundDateInput.value = todayValue;
if (!inboundDateInput.value) {
    const defaultReturn = new Date(today);
    defaultReturn.setDate(defaultReturn.getDate() + 3);
    inboundDateInput.value = dateInputValue(defaultReturn);
}
inboundDateInput.min = outboundDateInput.value;
outboundDateInput.addEventListener('change', () => {
    inboundDateInput.min = outboundDateInput.value;
    if (inboundDateInput.value < outboundDateInput.value) {
        const defaultReturn = new Date(`${outboundDateInput.value}T00:00:00`);
        defaultReturn.setDate(defaultReturn.getDate() + 3);
        inboundDateInput.value = dateInputValue(defaultReturn);
    }
    updateDateSummary();
    refreshTotal();
});
inboundDateInput.addEventListener('change', () => {
    updateDateSummary();
    refreshTotal();
});
function applyTripType() {
    const oneWay = isOneWayTrip();
    document.querySelector('#inboundDateField').hidden = oneWay;
    inboundDateInput.disabled = oneWay;
    inboundDateInput.required = !oneWay;
    updateDateSummary();
    updateFlightRouteSummary();
}
document.querySelectorAll('input[name="tripType"]').forEach(input => input.addEventListener('change', applyTripType));
document.querySelector('#inboundDateField').hidden = isOneWayTrip();
inboundDateInput.disabled = isOneWayTrip();
updateDateSummary();

const flightDestinationCodes = [
    ['도쿄', 'TYO'], ['교토', 'KIX'], ['삿포로', 'CTS'], ['가나자와', 'KMQ'], ['오사카', 'KIX'], ['하코네', 'HND'], ['후쿠오카', 'FUK'], ['다카야마', 'NGO'],
    ['나고야', 'NGO'], ['오키나와', 'OKA'], ['나가사키', 'NGS'], ['히로시마', 'HIJ'], ['센다이', 'SDJ'], ['고베', 'UKB'], ['나라', 'KIX'], ['마쓰야마', 'MYJ'],
    ['구마모토', 'KMJ'], ['요코하마', 'HND'], ['가고시마', 'KOJ'], ['아오모리', 'AOJ'], ['아사히카와', 'AKJ'], ['하코다테', 'HKD'], ['오비히로', 'OBO'], ['시즈오카', 'FSZ'],
    ['오카야마', 'OKJ'], ['니가타', 'KIJ'], ['기타큐슈', 'KKJ'], ['다카마쓰', 'TAK'], ['오이타', 'OIT'], ['미야자키', 'KMI'], ['이시가키', 'ISG'], ['시모지시마', 'SHI'],
    ['아키타', 'AXT'], ['도야마', 'TOY'], ['요나고', 'YGJ'], ['사가', 'HSG'], ['도쿠시마', 'TKS']
];
const destinationAirportSelect = document.querySelector('#destinationAirport');
const originAirportSelect = document.querySelector('#originAirport');
// 출발 공항별 직항 도착 공항 코드. 노선 정보를 못 불러오면 null이고, 그때는 모든 도착지를 보여줘요.
let flightRoutesByOrigin = null;

function renderDestinationOptions() {
    const previousCity = destinationAirportSelect.selectedOptions[0]?.dataset.city;
    const available = flightRoutesByOrigin?.get(originAirportSelect.value);
    const cities = flightDestinationCodes.filter(([, code]) => !available || available.has(code));
    destinationAirportSelect.replaceChildren(...cities.map(([city, code]) => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = `${city} (${code})`;
        option.dataset.city = city;
        return option;
    }));
    const keep = [...destinationAirportSelect.options].find(option => option.dataset.city === previousCity)
        || [...destinationAirportSelect.options].find(option => option.value === 'TYO');
    if (keep) keep.selected = true;
}

function applyFlightRoutes(data) {
    const origins = (data?.origins || []).filter(item => /^[A-Z]{3}$/.test(item.code) && Array.isArray(item.destinations) && item.destinations.length);
    if (!origins.length) return false;
    const previousOrigin = originAirportSelect.value;
    flightRoutesByOrigin = new Map(origins.map(item => [item.code, new Set(item.destinations)]));
    originAirportSelect.replaceChildren(...origins.map(item => {
        const option = document.createElement('option');
        option.value = item.code;
        option.textContent = `${item.name || item.code} (${item.code})`;
        return option;
    }));
    originAirportSelect.value = flightRoutesByOrigin.has(previousOrigin) ? previousOrigin : origins[0].code;
    renderDestinationOptions();
    updateFlightRouteSummary();
    if (originAirportSelect.value !== previousOrigin) updateTransportEstimate(false);
    return true;
}

async function loadFlightRoutes() {
    for (const source of ['/api/routes', 'routes-kr-jp.json']) {
        try {
            const response = await fetch(source, {headers: {Accept: 'application/json'}});
            if (response.ok && applyFlightRoutes(await response.json())) return;
        } catch {
            // 다음 경로로 다시 시도해요.
        }
    }
}

renderDestinationOptions();
originAirportSelect.addEventListener('change', renderDestinationOptions);
['#originAirport', '#destinationAirport', '#adultCount'].forEach(selector => document.querySelector(selector).addEventListener('change', updateFlightRouteSummary));
updateFlightRouteSummary();
loadFlightRoutes();
const flightResults = document.querySelector('#flightResults');
const flightSearchButton = document.querySelector('#flightSearchButton');

function formatFlightTime(value) {
    if (!value) return '시간 미제공';
    return new Intl.DateTimeFormat('ko-KR', {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'}).format(new Date(value));
}

function offerDate(value) {
    return /^\d{4}-\d{2}-\d{2}/.test(value || '') ? String(value).slice(0, 10) : '';
}

function renderFlightOffers(offers, searchedAt, searchCriteria) {
    flightResults.replaceChildren();
    if (!offers.length) {
        flightResults.textContent = '선택한 조건의 항공편을 찾지 못했어요. 날짜나 도착 공항을 바꿔서 다시 검색해 보세요.';
        flightResults.classList.add('has-message');
        return;
    }
    flightResults.classList.remove('has-message');
    const heading = document.createElement('b');
    heading.className = 'flight-results-heading';
    heading.textContent = `${offers.length}개 항공권 검색 결과 · 운임순 · ${searchedAt.source || 'Travelpayouts'} 최근 검색 운임 · ${searchedAt.label} 조회`;
    flightResults.append(heading);
    if (searchedAt.dateMatch === 'nearby') {
        const notice = document.createElement('p');
        notice.className = 'flight-results-notice';
        notice.textContent = `선택한 날짜의 운임 데이터가 없어 앞뒤 ${searchedAt.nearbyDays || 7}일 안의 가까운 날짜 운임을 보여드려요. 선택하면 여행 날짜가 해당 항공편 날짜로 바뀌어요.`;
        flightResults.append(notice);
    }
    offers.sort((a, b) => a.amount - b.amount).forEach(offer => {
        const item = document.createElement('article');
        item.className = 'flight-offer';
        const details = document.createElement('div');
        details.className = 'flight-offer-details';
        const airline = document.createElement('b');
        airline.textContent = `${offer.airline} (${offer.airlineCode})`;
        const times = document.createElement('span');
        const outboundText = `가는 편 ${formatFlightTime(offer.outbound?.departAt)} · ${offer.outbound?.stops ? `경유 ${offer.outbound.stops}회` : '직항'}`;
        times.textContent = offer.inbound
            ? `${outboundText} / 오는 편 ${formatFlightTime(offer.inbound.departAt)} · ${offer.inbound.stops ? `경유 ${offer.inbound.stops}회` : '직항'}`
            : `편도 · ${outboundText}`;
        const bag = document.createElement('small');
        bag.textContent = `${offer.flightNumber ? `${offer.flightNumber} · ` : ''}위탁수하물: ${offer.baggage?.text || '포함 여부 확인 필요'}`;
        details.append(airline, times, bag);
        if (offer.exactDates === false) {
            const dateTag = document.createElement('em');
            dateTag.className = 'flight-offer-date-tag';
            dateTag.textContent = `다른 날짜 · ${offerDate(offer.outbound?.departAt)} 출발${offer.inbound ? ` · ${offerDate(offer.inbound.departAt)} 귀국` : ''}`;
            details.append(dateTag);
        }
        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'flight-offer-select';
        action.textContent = `선택 · ₩ ${money(offer.amount)}`;
        action.addEventListener('click', () => selectFlightOffer(offer, searchCriteria, searchedAt));
        const actions = document.createElement('div');
        actions.className = 'flight-offer-actions';
        const snapshot = flightSnapshot(offer, searchCriteria);
        const save = document.createElement('button');
        save.type = 'button';
        save.className = 'flight-offer-save';
        save.dataset.flightKey = flightKey(snapshot);
        renderFlightSaveButton(save);
        save.addEventListener('click', () => toggleSavedFlight(snapshot));
        actions.append(action, save);
        item.append(details, actions);
        flightResults.append(item);
    });
}

function selectFlightOffer(offer, searchCriteria, searchedAt) {
    if (offer.currency !== 'KRW') {
        toast(`제공처가 ${offer.currency} 운임을 반환해 계산기에 적용하지 못했어요.`);
        return;
    }
    const offerDeparture = offerDate(offer.outbound?.departAt);
    const offerReturn = offerDate(offer.inbound?.departAt);
    const offerIsOneWay = !offer.inbound;
    const datesChanged = offer.exactDates === false && offerDeparture && (offerIsOneWay || offerReturn);
    if (datesChanged) {
        searchCriteria = {...searchCriteria, departureDate: offerDeparture, ...(offerIsOneWay ? {} : {returnDate: offerReturn})};
        outboundDateInput.value = offerDeparture;
        outboundDateInput.dispatchEvent(new Event('change'));
        if (!offerIsOneWay) {
            inboundDateInput.value = offerReturn;
            inboundDateInput.dispatchEvent(new Event('change'));
        }
    }
    benefitState.fare = offer.amount;
    const airline = document.querySelector('#selectedAirline');
    airline.replaceChildren(document.createTextNode(offer.airline));
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = offer.airlineCode;
    airline.append(' ', badge);
    document.querySelector('#selectedFare').replaceChildren(`₩ ${money(offer.amount)}`, Object.assign(document.createElement('small'), {textContent: `${offer.source || 'Travelpayouts'} 운임`}));
    const timestamp = searchedAt.date.toLocaleString('ko-KR', {dateStyle: 'medium', timeStyle: 'short'});
    document.querySelector('#fareSourceStatus').textContent = `${offer.source || 'Travelpayouts'} 최근 검색 운임 · ${timestamp} 조회 · 캐시된 가격이라 최종 결제 금액은 판매처에서 재확인하세요.`;
    const finalPriceLink = document.querySelector('#finalPriceLink');
    const sellerSearch = new URL('https://www.skyscanner.net/g/referrals/v1/flights/day-view/');
    const sellerParams = new URLSearchParams({
        origin: searchCriteria.origin.toLowerCase(),
        destination: searchCriteria.destination.toLowerCase(),
        outboundDate: searchCriteria.departureDate,
        adultsv2: String(searchCriteria.adults),
        market: 'KR',
        locale: 'ko-KR',
        currency: 'KRW'
    });
    if (!offerIsOneWay && searchCriteria.returnDate) sellerParams.set('inboundDate', searchCriteria.returnDate);
    sellerSearch.search = sellerParams;
    const hasBookingUrl = /^https:\/\/www\.aviasales\.com\//.test(offer.bookingUrl || '');
    finalPriceLink.href = hasBookingUrl ? offer.bookingUrl : sellerSearch.toString();
    finalPriceLink.textContent = hasBookingUrl ? 'Aviasales에서 이 항공편 최종 운임 확인 ↗' : 'Skyscanner에서 같은 조건으로 재검색 ↗';
    finalPriceLink.hidden = false;
    const bagStatus = offer.baggage?.status || 'unknown';
    const bagLabel = document.querySelector('#bagCostLabel');
    if (bagStatus === 'included') {
        benefitState.bags = 0;
        document.querySelector('#bagInput').value = 0;
        bagLabel.textContent = `위탁수하물 포함 (${offer.baggage.text})`;
    } else if (bagStatus === 'excluded' || bagStatus === 'unknown' || bagStatus === 'partial') {
        benefitState.bags = benefitState.bagEstimate;
        document.querySelector('#bagInput').value = benefitState.bagEstimate;
        saveBenefitProfile();
        bagLabel.textContent = bagStatus === 'excluded'
            ? '위탁수하물 미포함 (추가 비용은 직접 입력)'
            : `위탁수하물 확인 필요 (${offer.baggage?.text || '미확인'})`;
    }
    const legsText = offerIsOneWay
        ? `편도 · 가는 편 ${formatFlightTime(offer.outbound?.departAt)}`
        : `가는 편 ${formatFlightTime(offer.outbound?.departAt)} · 오는 편 ${formatFlightTime(offer.inbound?.departAt)}`;
    document.querySelector('#selectedFlightInfo').textContent = `${legsText} · ${bagStatus === 'included' ? '포함 수하물 비용 제외' : '수하물 비용 확인 필요'}`;
    updateFlightRouteSummary();
    refreshTotal();
    flightResults.classList.add('collapsed');
    toast(datesChanged
        ? `선택한 항공권 운임을 반영하고 ${offerIsOneWay ? `출발일을 ${offerDeparture}로` : `여행 날짜를 ${offerDeparture} ~ ${offerReturn}로`} 바꿨어요.`
        : '선택한 항공권 운임을 총비용에 반영했어요.');
}

document.querySelector('#flightSearchForm').addEventListener('submit', async event => {
    event.preventDefault();
    const params = new URLSearchParams({
        origin: document.querySelector('#originAirport').value,
        destination: destinationAirportSelect.value,
        departureDate: document.querySelector('#outboundDate').value,
        adults: document.querySelector('#adultCount').value,
        tripType: isOneWayTrip() ? 'oneway' : 'round'
    });
    if (!isOneWayTrip()) params.set('returnDate', document.querySelector('#inboundDate').value);
    flightSearchButton.disabled = true;
    flightSearchButton.textContent = '검색 중…';
    flightResults.classList.remove('collapsed');
    flightResults.classList.add('has-message');
    flightResults.textContent = 'Travelpayouts에서 항공권 운임을 가져오고 있어요…';
    try {
        const response = await fetch(`/api/flights?${params}`);
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || '항공권 검색 서버에 연결하지 못했어요. npm start로 사이트를 실행해 주세요.');
        const searchedAt = {
            source: payload.source || 'Travelpayouts',
            dateMatch: payload.dateMatch || 'exact',
            nearbyDays: payload.nearbyDays,
            date: payload.searchedAt ? new Date(payload.searchedAt) : new Date(),
            label: (payload.searchedAt ? new Date(payload.searchedAt) : new Date()).toLocaleString('ko-KR', {dateStyle: 'medium', timeStyle: 'short'})
        };
        renderFlightOffers(payload.offers || [], searchedAt, {
            ...Object.fromEntries(params),
            destinationCity: destinationAirportSelect.selectedOptions[0]?.dataset.city || ''
        });
    } catch (error) {
        flightResults.classList.add('has-message');
        flightResults.textContent = error.message || '항공권 검색을 완료하지 못했어요.';
    } finally {
        flightSearchButton.disabled = false;
        flightSearchButton.textContent = '항공권 검색';
    }
});

document.getElementById('cardBenefit').onclick = () => {
    openBenefitDialog('profileCardName');
};
document.getElementById('mileBenefit').onclick = () => {
    openBenefitDialog('profileMilesBalance');
};
document.getElementById('pointBenefit').onclick = () => {
    openBenefitDialog('profilePointsBalance');
};

const profileButton = document.getElementById('profileButton');
const profileLabel = document.getElementById('profileLabel');
const profileAvatar = document.getElementById('profileAvatar');
const googleLogo = document.getElementById('googleLogo');
const logoutButton = document.getElementById('logoutButton');
let googleUser = null;

function renderGoogleProfile(user) {
    googleUser = user;
    profileAvatar.hidden = !user;
    profileAvatar.style.display = user ? 'grid' : 'none';
    googleLogo.hidden = Boolean(user);
    googleLogo.style.display = user ? 'none' : 'grid';
    logoutButton.hidden = !user;
    logoutButton.style.display = user ? 'inline-flex' : 'none';
    if (user) {
        profileLabel.textContent = user.name;
        profileAvatar.textContent = Array.from(user.name.trim())[0] || 'G';
        profileButton.setAttribute('aria-label', `${user.name} 마이페이지 열기`);
        profileButton.title = `마이페이지 · ${user.email}`;
    } else {
        if (savedDestinations.length) setSavedDestinations([]);
        if (savedFlights.length) setSavedFlights([]);
        profileLabel.textContent = 'Google로 로그인';
        profileButton.setAttribute('aria-label', 'Google로 로그인');
        profileButton.removeAttribute('title');
    }
}

profileButton.addEventListener('click', () => {
    if (!googleUser) window.location.assign('/auth/google');
    else openMyPage();
});

const myPageDialog = document.getElementById('myPageDialog');
const loginRequiredDialog = document.getElementById('loginRequiredDialog');
const pendingSaveKey = 'yorimichi-pending-save';

function setSavedDestinations(list) {
    savedDestinations = Array.isArray(list) ? list.filter(item => item && typeof item.name === 'string') : [];
    renderRegionExplorer();
    if (myPageDialog.open) renderMyPage();
}

async function savedDestinationsRequest(method, name) {
    const response = await fetch('/api/me/saved-destinations', {
        method,
        credentials: 'same-origin',
        headers: name ? {'Content-Type': 'application/json'} : {},
        body: name ? JSON.stringify({name}) : undefined
    });
    const payload = await response.json().catch(() => ({}));
    if (response.status === 401) {
        renderGoogleProfile(null);
        throw Object.assign(new Error(payload.error || '로그인이 필요해요.'), {status: 401});
    }
    if (!response.ok) throw new Error(payload.error || '저장한 여행지를 처리하지 못했어요.');
    return payload.savedDestinations || [];
}

function askLogin(name) {
    if (name) sessionStorage.setItem(pendingSaveKey, name);
    document.getElementById('loginRequiredMessage').textContent = name
        ? `${name} 여행지를 저장하려면 로그인해 주세요. 로그인하면 바로 저장되고, 마이페이지에서 볼 수 있어요.`
        : '여행지를 저장하려면 로그인해 주세요. 저장한 여행지는 마이페이지에서 볼 수 있어요.';
    loginRequiredDialog.showModal();
}

async function toggleSavedDestination(name) {
    if (!googleUser) {
        askLogin(name);
        return;
    }
    const wasSaved = savedDestinationNames().has(name);
    const previous = savedDestinations;
    setSavedDestinations(wasSaved
        ? savedDestinations.filter(item => item.name !== name)
        : [{name, savedAt: new Date().toISOString()}, ...savedDestinations]);
    try {
        setSavedDestinations(await savedDestinationsRequest(wasSaved ? 'DELETE' : 'POST', name));
        toast(wasSaved ? `${name} 여행지를 저장 해제했어요.` : `${name} 여행지를 저장했어요. 마이페이지에서 볼 수 있어요.`);
    } catch (error) {
        setSavedDestinations(previous);
        if (error.status === 401) askLogin(name);
        else toast(error.message);
    }
}

function renderMyPage() {
    if (!googleUser) return;
    document.getElementById('myPageName').textContent = googleUser.name;
    document.getElementById('myPageEmail').textContent = googleUser.email;
    document.getElementById('myPageAvatar').textContent = Array.from(googleUser.name.trim())[0] || 'G';
    const list = document.getElementById('mySavedList');
    const items = savedDestinations
        .map(item => ({item, destination: destinations.find(d => d.name === item.name)}))
        .filter(entry => entry.destination);
    document.getElementById('mySavedCount').textContent = items.length;
    document.getElementById('mySavedEmpty').hidden = items.length > 0;
    list.replaceChildren(...items.map(({item, destination}) => {
        const card = document.createElement('article');
        card.className = 'my-saved-card';
        const image = document.createElement('img');
        image.src = imageUrl(destination.image);
        image.alt = `${destination.name} 여행 사진`;
        image.loading = 'lazy';
        image.onerror = () => { image.onerror = null; image.src = imageUrl('photo-1562887059-f11cd4f5e989'); };
        const body = document.createElement('div');
        body.className = 'my-saved-card-body';
        const title = document.createElement('b');
        title.textContent = destination.name;
        const desc = document.createElement('p');
        desc.textContent = `${destination.region} · ${destination.desc}`;
        const savedAt = document.createElement('small');
        const date = new Date(item.savedAt);
        savedAt.textContent = Number.isNaN(date.getTime()) ? '' : `${date.toLocaleDateString('ko-KR')} 저장`;
        body.append(title, desc, savedAt);
        const actions = document.createElement('div');
        actions.className = 'my-saved-actions';
        const flight = document.createElement('button');
        flight.type = 'button';
        flight.className = 'my-saved-flight';
        flight.textContent = '항공권 보기';
        flight.addEventListener('click', () => showFlightsFor(destination.name));
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '저장 해제';
        remove.addEventListener('click', () => toggleSavedDestination(destination.name));
        actions.append(flight, remove);
        card.append(image, body, actions);
        return card;
    }));
    renderMyBenefits();
    renderMySavedFlights();
}

function showFlightsFor(city) {
    myPageDialog.close();
    const option = [...destinationAirportSelect.options].find(item => item.dataset.city === city);
    if (option) {
        option.selected = true;
        destinationAirportSelect.dispatchEvent(new Event('change'));
    } else {
        toast(`${originAirportSelect.selectedOptions[0]?.textContent || '선택한 공항'}에서 ${city}(으)로 가는 직항 노선이 없어요. 출발 공항을 바꿔 보세요.`);
    }
    document.getElementById('cost').scrollIntoView({behavior: 'smooth'});
}

async function openMyPage() {
    if (!googleUser) {
        askLogin();
        return;
    }
    renderMyPage();
    if (!myPageDialog.open) myPageDialog.showModal();
    try {
        setSavedDestinations(await savedDestinationsRequest('GET'));
        setSavedFlights(await accountRequest('/api/me/saved-flights', 'GET').then(payload => payload.savedFlights));
    } catch (error) {
        if (error.status === 401) { myPageDialog.close(); askLogin(); }
        else toast(error.message);
    }
}

document.getElementById('closeMyPage').addEventListener('click', () => myPageDialog.close());
myPageDialog.addEventListener('click', event => { if (event.target === myPageDialog) myPageDialog.close(); });
myPageDialog.addEventListener('close', () => {
    if (window.location.hash === '#mypage') history.replaceState(null, '', window.location.pathname + window.location.search);
});
document.getElementById('closeLoginRequired').addEventListener('click', () => loginRequiredDialog.close());
document.getElementById('cancelLoginRequired').addEventListener('click', () => {
    sessionStorage.removeItem(pendingSaveKey);
    loginRequiredDialog.close();
});
document.getElementById('confirmLoginRequired').addEventListener('click', () => window.location.assign('/auth/google'));
window.addEventListener('hashchange', () => { if (window.location.hash === '#mypage') openMyPage(); });
document.getElementById('myPageNavLink').addEventListener('click', event => {
    event.preventDefault();
    openMyPage();
});

logoutButton.addEventListener('click', async () => {
    try {
        const response = await fetch('/auth/logout', {method: 'POST', credentials: 'same-origin'});
        if (!response.ok) throw new Error('로그아웃 요청을 완료하지 못했어요.');
        renderGoogleProfile(null);
        if (myPageDialog.open) myPageDialog.close();
        toast('Google 계정에서 로그아웃했어요.');
    } catch (error) {
        toast(error.message || '로그아웃하지 못했어요.');
    }
});

async function loadGoogleProfile() {
    const loginResult = new URLSearchParams(window.location.search).get('login');
    if (loginResult) {
        const message = loginResult === 'not-configured'
            ? 'Google 로그인을 시작하려면 서버 .env에 Google OAuth 정보를 설정해 주세요.'
            : 'Google 로그인에 실패했어요. 설정과 계정 권한을 확인해 주세요.';
        toast(message);
        history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
    }
    try {
        const response = await fetch('/api/session', {credentials: 'same-origin'});
        if (!response.ok) throw new Error('session request failed');
        const payload = await response.json();
        renderGoogleProfile(payload.user || null);
    } catch {
        renderGoogleProfile(null);
    }
    if (!googleUser) return;
    syncBenefitsFromAccount();
    accountRequest('/api/me/saved-flights', 'GET')
        .then(payload => setSavedFlights(payload.savedFlights))
        .catch(error => console.warn('관심 항공권을 불러오지 못했어요.', error));
    try {
        setSavedDestinations(await savedDestinationsRequest('GET'));
        // 로그인 전에 저장하려던 여행지가 있으면 로그인 직후 저장해요.
        const pending = sessionStorage.getItem(pendingSaveKey);
        sessionStorage.removeItem(pendingSaveKey);
        if (pending && !savedDestinationNames().has(pending) && destinations.some(d => d.name === pending)) {
            await toggleSavedDestination(pending);
        }
        if (window.location.hash === '#mypage') openMyPage();
    } catch (error) {
        console.warn('저장한 여행지를 불러오지 못했어요.', error);
    }
}

// ===== 계정 공통 요청 =====
async function accountRequest(url, method, body) {
    const response = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers: body ? {'Content-Type': 'application/json'} : {},
        body: body ? JSON.stringify(body) : undefined
    });
    const payload = await response.json().catch(() => ({}));
    if (response.status === 401) {
        renderGoogleProfile(null);
        throw Object.assign(new Error(payload.error || '로그인이 필요해요.'), {status: 401});
    }
    if (!response.ok) throw new Error(payload.error || '요청을 처리하지 못했어요.');
    return payload;
}

// ===== 내 혜택 계정 저장 =====
let benefitsUpdatedAt = null;

async function uploadBenefitsToAccount() {
    if (!googleUser) return;
    try {
        const payload = await accountRequest('/api/me/benefits', 'PUT', {benefits: benefitProfile()});
        benefitsUpdatedAt = payload.updatedAt;
        if (myPageDialog.open) renderMyBenefits();
    } catch (error) {
        if (error.status !== 401) toast(`혜택을 계정에 저장하지 못했어요. ${error.message}`);
    }
}

async function syncBenefitsFromAccount() {
    try {
        const payload = await accountRequest('/api/me/benefits', 'GET');
        if (payload.benefits) {
            // 계정에 저장된 혜택이 있으면 그 값을 이 브라우저에도 적용해요.
            Object.assign(benefitState, payload.benefits);
            benefitsUpdatedAt = payload.updatedAt;
            try { localStorage.setItem(benefitStorageKey, JSON.stringify(benefitProfile())); } catch { /* 무시 */ }
            syncBenefitForm();
            refreshTotal();
        } else if (localStorage.getItem(benefitStorageKey)) {
            // 처음 로그인했을 때는 이 브라우저에 있던 혜택을 계정으로 옮겨요.
            await uploadBenefitsToAccount();
        }
        if (myPageDialog.open) renderMyBenefits();
    } catch (error) {
        console.warn('계정 혜택을 불러오지 못했어요.', error);
    }
}

function renderMyBenefits() {
    const list = document.getElementById('myBenefitList');
    const rows = [
        ['카드', `${benefitState.cardName || '미설정'} · ${benefitState.cardRate}% 할인 · 최대 ₩ ${money(benefitState.cardCap)} · 조건 ${benefitState.cardEligible ? '충족' : '미충족'}`],
        ['마일리지', `${money(benefitState.milesBalance)}마일 보유 · 1마일 ₩ ${money(benefitState.mileValue)} · 이번 결제 ${money(benefitState.miles)}마일 사용`],
        ['포인트', `${money(benefitState.pointsBalance)}포인트 보유 · 1포인트 ₩ ${money(benefitState.pointValue)} · 이번 결제 ${money(benefitState.points)}포인트 사용`]
    ];
    list.replaceChildren(...rows.map(([label, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        row.append(dt, dd);
        return row;
    }));
    const date = benefitsUpdatedAt ? new Date(benefitsUpdatedAt) : null;
    document.getElementById('myBenefitStatus').textContent = date && !Number.isNaN(date.getTime())
        ? `계정에 저장됨 · ${date.toLocaleString('ko-KR', {dateStyle: 'medium', timeStyle: 'short'})}`
        : '아직 계정에 저장되지 않았어요. 혜택을 수정하면 계정에 저장돼요.';
}

document.getElementById('myBenefitEdit').addEventListener('click', () => {
    myPageDialog.close();
    openBenefitDialog('profileCardName');
});

// ===== 관심 항공권 =====
let savedFlights = [];

function flightSnapshot(offer, criteria) {
    const departureDate = offerDate(offer.outbound?.departAt) || criteria.departureDate;
    const oneWay = !offer.inbound;
    return {
        origin: criteria.origin,
        destination: criteria.destination,
        destinationCity: criteria.destinationCity || '',
        tripType: oneWay ? 'oneway' : 'round',
        departureDate,
        returnDate: oneWay ? '' : (offerDate(offer.inbound?.departAt) || criteria.returnDate || ''),
        adults: Number(criteria.adults) || 1,
        airline: offer.airline,
        airlineCode: offer.airlineCode,
        flightNumber: offer.flightNumber || '',
        amount: offer.amount,
        currency: offer.currency,
        outbound: offer.outbound,
        inbound: offer.inbound || null,
        bookingUrl: offer.bookingUrl || ''
    };
}

const flightKey = flight => [flight.origin, flight.destination, flight.airlineCode, flight.flightNumber, flight.outbound?.departAt, flight.inbound?.departAt || ''].join('|');

function renderFlightSaveButton(button) {
    const saved = savedFlights.some(item => flightKey(item) === button.dataset.flightKey);
    button.textContent = saved ? '★ 관심 항공권' : '☆ 관심 저장';
    button.classList.toggle('saved', saved);
    button.setAttribute('aria-pressed', String(saved));
}

function setSavedFlights(list) {
    savedFlights = Array.isArray(list) ? list : [];
    document.querySelectorAll('.flight-offer-save').forEach(renderFlightSaveButton);
    if (myPageDialog.open) renderMySavedFlights();
}

async function toggleSavedFlight(snapshot) {
    if (!googleUser) {
        document.getElementById('loginRequiredMessage').textContent = '관심 항공권을 저장하려면 로그인해 주세요. 저장한 항공권은 마이페이지에서 가격을 다시 확인할 수 있어요.';
        loginRequiredDialog.showModal();
        return;
    }
    const existing = savedFlights.find(item => flightKey(item) === flightKey(snapshot));
    try {
        const payload = existing
            ? await accountRequest('/api/me/saved-flights', 'DELETE', {id: existing.id})
            : await accountRequest('/api/me/saved-flights', 'POST', {flight: snapshot});
        setSavedFlights(payload.savedFlights);
        toast(existing ? '관심 항공권에서 뺐어요.' : '관심 항공권으로 저장했어요. 마이페이지에서 가격을 다시 확인할 수 있어요.');
    } catch (error) {
        if (error.status === 401) loginRequiredDialog.showModal();
        else toast(error.message);
    }
}

function airportLabel(code) {
    const option = [...originAirportSelect.options].find(item => item.value === code);
    return option ? option.textContent.split(' (')[0] : code;
}

async function checkSavedFlightPrice(flight, output, button) {
    if (flight.departureDate < dateInputValue(new Date())) {
        output.textContent = '출발일이 지난 항공권이에요.';
        return;
    }
    button.disabled = true;
    output.textContent = '현재 가격을 확인하는 중…';
    try {
        const params = new URLSearchParams({
            origin: flight.origin, destination: flight.destination, departureDate: flight.departureDate,
            adults: String(flight.adults), tripType: flight.tripType
        });
        if (flight.tripType === 'round') params.set('returnDate', flight.returnDate);
        const response = await fetch(`/api/flights?${params}`);
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || '가격을 확인하지 못했어요.');
        const offers = (payload.offers || []).filter(item => item.currency === 'KRW');
        const same = offers.find(item => flightKey(flightSnapshot(item, flight)) === flightKey(flight));
        if (same) {
            const diff = same.amount - flight.amount;
            output.textContent = diff === 0
                ? `현재 ₩ ${money(same.amount)} · 저장할 때와 같아요`
                : `현재 ₩ ${money(same.amount)} · 저장할 때보다 ₩ ${money(Math.abs(diff))} ${diff < 0 ? '내렸어요 ▼' : '올랐어요 ▲'}`;
            output.className = `my-flight-price ${diff < 0 ? 'down' : diff > 0 ? 'up' : ''}`;
        } else if (offers.length) {
            const cheapest = Math.min(...offers.map(item => item.amount));
            output.textContent = `같은 항공편 운임은 지금 없어요 · 같은 노선 현재 최저 ₩ ${money(cheapest)}`;
        } else {
            output.textContent = '지금은 이 노선·날짜의 운임 데이터가 없어요.';
        }
    } catch (error) {
        output.textContent = error.message;
    } finally {
        button.disabled = false;
    }
}

function renderMySavedFlights() {
    const list = document.getElementById('myFlightList');
    document.getElementById('myFlightCount').textContent = savedFlights.length;
    document.getElementById('myFlightEmpty').hidden = savedFlights.length > 0;
    list.replaceChildren(...savedFlights.map(flight => {
        const card = document.createElement('article');
        card.className = 'my-flight-card';
        const head = document.createElement('div');
        head.className = 'my-flight-head';
        const route = document.createElement('b');
        route.textContent = `${airportLabel(flight.origin)} ${flight.tripType === 'oneway' ? '→' : '↔'} ${flight.destinationCity || flight.destination} (${flight.destination})`;
        const type = document.createElement('span');
        type.textContent = `${flight.tripType === 'oneway' ? '편도' : '왕복'} · ${flight.adults}인`;
        head.append(route, type);
        const detail = document.createElement('p');
        const legs = [`가는 편 ${formatFlightTime(flight.outbound?.departAt)}`];
        if (flight.inbound) legs.push(`오는 편 ${formatFlightTime(flight.inbound.departAt)}`);
        detail.textContent = `${flight.airline}${flight.flightNumber ? ` ${flight.flightNumber}` : ''} · ${legs.join(' · ')}`;
        const saved = document.createElement('small');
        const savedDate = new Date(flight.savedAt);
        saved.textContent = `저장할 때 ₩ ${money(flight.amount)}${Number.isNaN(savedDate.getTime()) ? '' : ` · ${savedDate.toLocaleDateString('ko-KR')} 저장`}`;
        const price = document.createElement('p');
        price.className = 'my-flight-price';
        const actions = document.createElement('div');
        actions.className = 'my-saved-actions';
        const check = document.createElement('button');
        check.type = 'button';
        check.className = 'my-saved-flight';
        check.textContent = '현재 가격 확인';
        check.addEventListener('click', () => checkSavedFlightPrice(flight, price, check));
        actions.append(check);
        if (flight.bookingUrl) {
            const book = document.createElement('a');
            book.className = 'my-flight-book';
            book.href = flight.bookingUrl;
            book.target = '_blank';
            book.rel = 'noopener noreferrer';
            book.textContent = '예약 페이지 ↗';
            actions.append(book);
        }
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '삭제';
        remove.addEventListener('click', async () => {
            try {
                setSavedFlights((await accountRequest('/api/me/saved-flights', 'DELETE', {id: flight.id})).savedFlights);
                toast('관심 항공권을 삭제했어요.');
            } catch (error) {
                toast(error.message);
            }
        });
        actions.append(remove);
        card.append(head, detail, saved, price, actions);
        return card;
    }));
}

// ===== 회원 탈퇴 =====
const deleteAccountDialog = document.getElementById('deleteAccountDialog');
document.getElementById('openDeleteAccount').addEventListener('click', () => deleteAccountDialog.showModal());
document.getElementById('cancelDeleteAccount').addEventListener('click', () => deleteAccountDialog.close());
document.getElementById('closeDeleteAccount').addEventListener('click', () => deleteAccountDialog.close());
document.getElementById('confirmDeleteAccount').addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
        await accountRequest('/api/me', 'DELETE', {});
        deleteAccountDialog.close();
        myPageDialog.close();
        benefitsUpdatedAt = null;
        renderGoogleProfile(null);
        toast('회원 탈퇴가 완료됐어요. 계정에 저장된 정보를 모두 삭제했어요.');
    } catch (error) {
        toast(error.message);
    } finally {
        button.disabled = false;
    }
});

loadGoogleProfile();
syncBenefitForm();
refreshTotal();


// Ease-out anchor navigation with a brief arrival highlight.
(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeFrame = null;

    function scrollToTarget(target) {
        if (activeFrame !== null) cancelAnimationFrame(activeFrame);
        const startY = window.scrollY;
        const targetY = target.getBoundingClientRect().top + startY;
        const distance = targetY - startY;
        const duration = reduceMotion ? 0 : Math.min(1100, Math.max(420, Math.abs(distance) * 0.55));
        const startTime = performance.now();

        if (!duration) {
            window.scrollTo(0, targetY);
            highlightTarget(target);
            return;
        }

        const animate = now => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            window.scrollTo(0, startY + distance * eased);
            if (progress < 1) activeFrame = requestAnimationFrame(animate);
            else {
                activeFrame = null;
                highlightTarget(target);
            }
        };
        activeFrame = requestAnimationFrame(animate);
    }

    function highlightTarget(target) {
        if (!target.matches('section')) return;
        target.classList.remove('section-arrive');
        void target.offsetWidth;
        target.classList.add('section-arrive');
        window.setTimeout(() => target.classList.remove('section-arrive'), 1250);
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            history.pushState(null, '', link.getAttribute('href'));
            scrollToTarget(target);
        });
    });

    const backToTop = document.getElementById('backToTop');
    const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 420);
    window.addEventListener('scroll', updateBackToTop, {passive: true});
    updateBackToTop();
    backToTop.addEventListener('click', () => {
        history.pushState(null, '', '#top');
        scrollToTarget(document.getElementById('top'));
    });
})();
