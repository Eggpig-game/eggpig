에그피그의 쿡쿡 키친 - 안드로이드 설치형 앱(PWA) 패키지
================================================

이 폴더는 안드로이드 휴대폰에 홈 화면 아이콘과 함께 전체 화면 앱으로 설치할 수 있는
PWA(Progressive Web App) 패키지입니다.

[포함 파일]
- index.html : 게임 본체 (오프라인 지원 서비스워커 연결)
- manifest.json : 앱 이름·아이콘·전체 화면 설정
- sw.js : 오프라인 캐시 저장 스크립트
- eggpig.jpg : 에그피그 원본 이미지 (무수정)
- fail_boom.gif : 미션 실패 폭발 연출 GIF
- icons/icon-192.png, icon-512.png, icon-maskable-512.png : 안드로이드 앱 아이콘

[안드로이드 앱으로 설치하는 방법]
1. 이 압축 파일의 내용을 풀고 Netlify Drop(https://app.netlify.com/drop) 또는
   GitHub Pages 같은 무료 정적 호스팅에 폴더째 올립니다.
2. 생성된 https:// 주소를 안드로이드 크롬(Chrome)이나 삼성 인터넷으로 엽니다.
3. 브라우저 메뉴(⋮)에서 [앱 설치] 또는 [홈 화면에 추가]를 누르면
   에그피그 아이콘과 함께 주소창 없는 전체 화면 앱으로 설치됩니다.

[실제 APK 파일이 필요할 때]
위에서 만든 https:// 주소를 https://www.pwabuilder.com 에 입력하면
안드로이드용 APK / AAB(구글 플레이 업로드용) 파일로 바로 변환해 내려받을 수 있습니다.
