# Google 로그인 설정

## Google Cloud Console

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트를 선택하거나 새로 만듭니다.
2. Google Auth Platform의 브랜딩 화면에서 앱 이름, 지원 이메일, 개발자 연락처를 설정합니다.
3. 대상 사용자 설정을 완료합니다. 테스트 모드라면 로그인할 Google 계정을 테스트 사용자로 추가합니다.
4. 클라이언트 메뉴에서 OAuth 클라이언트를 만들고 애플리케이션 유형으로 **웹 애플리케이션**을 선택합니다.
5. 로컬 개발용 승인된 리디렉션 URI에 다음 주소를 추가합니다.

   `http://localhost:4173/auth/google/callback`

6. 발급된 Client ID와 Client Secret을 프로젝트 `.env` 파일에 입력합니다. `.env.example`을 참고하세요. `.env`는 Git에 커밋하지 않습니다.
7. Node 서버를 다시 시작한 다음 사이트의 **Google 로그인** 버튼을 눌러 테스트합니다.

배포 환경에서는 실제 사이트의 HTTPS 주소를 승인된 리디렉션 URI와 `GOOGLE_REDIRECT_URI`에 동일하게 지정해야 합니다. Client Secret은 브라우저 코드에 넣지 말고 서버 환경변수로만 관리합니다.

## 현재 로그인 동작

- Google 계정으로 인증하고 이름과 이메일을 확인합니다.
- 서버가 `HttpOnly`, `SameSite=Lax` 세션 쿠키를 발급합니다.
- 헤더 버튼에는 로그인한 이름이 표시되고 다시 누르면 로그아웃합니다.
- 세션은 현재 서버 메모리에 저장되므로 서버가 재시작되면 다시 로그인해야 합니다. 카드·마일리지 혜택 정보는 기존처럼 브라우저 로컬 저장소에 남으며 Google 계정 간 동기화는 하지 않습니다.
