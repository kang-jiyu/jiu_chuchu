# Portfolio Website - Social Media Manager

아름다운 소셜 미디어 매니저/콘텐츠 크리에이터를 위한 포트폴리오 웹사이트입니다.

## 🎨 디자인 특징

- **다크모드 기본**: Charleston Green과 Dark Liver 색상의 교차 배경
- **반응형 레이아웃**: 모든 디바이스에서 완벽하게 작동
- **모던한 UI/UX**: 깔끔한 타이포그래피와 부드러운 애니메이션
- **직관적인 네비게이션**: 사용자 친화적인 메뉴 구조
- **섹션 교차 배경**: Charleston(기본) ↔ Dark Liver(교차) 패턴

## 📱 주요 기능

### 1. 히어로 섹션
- 3개의 세로형 이미지 배경
- 타이핑 효과가 있는 메인 타이틀
- CTA 버튼

### 2. About Me
- 개인 소개 및 경력
- 소셜 미디어 링크

### 3. Mission & Vision
- 브랜드 미션과 비전
- 시각적 요소와 함께 표현

### 4. Social Media Posts
- 인스타그램 포스트 갤러리
- 전략 버튼

### 5. YouTube Videos
- 모바일 및 데스크톱 목업
- 비디오 콘텐츠 소개

### 6. My Promise
- 클라이언트에 대한 약속
- 신뢰성 강조

### 7. Portfolio Works
- 비디오 포트폴리오 (poster 썸네일 포함)
- 4개의 주요 영상 작품
- 직접 재생 가능한 비디오 플레이어

### 8. Projects
- 프로젝트 갤러리
- 상세 보기 모달

### 9. Contact
- 연락처 정보
- 소셜 미디어 링크

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, 애니메이션
- **JavaScript**: 인터랙티브 기능
- **Font Awesome**: 아이콘
- **Google Fonts**: Inter 폰트

## 🚀 시작하기

1. 프로젝트를 다운로드하거나 클론합니다
2. `index.html` 파일을 웹 브라우저에서 엽니다
3. 또는 로컬 서버를 실행합니다:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   ```

## 📁 파일 구조

```
portfolio/
├── index.html                    # 메인 HTML 파일
├── styles.css                    # CSS 스타일시트
├── script.js                     # JavaScript 기능
├── assets/
│   ├── images/
│   │   ├── aboutme.png          # 프로필 이미지
│   │   ├── thumbnails/          # 비디오 썸네일
│   │   │   ├── happy-pop.jpg
│   │   │   ├── final-output.jpg
│   │   │   ├── wedding-final.jpg
│   │   │   └── contest-final.jpg
│   │   ├── 해피팝광고영상기획서/  # 프로젝트 이미지
│   │   ├── 해피팝상세페이지/      # 프로젝트 이미지
│   │   └── SNS 운영계획서/       # 프로젝트 이미지
│   └── videos/                  # 비디오 파일
│       ├── happy pop.mp4
│       ├── Final output.mp4
│       ├── wedding Final.mp4
│       └── final videos.mp4
└── README.md                     # 프로젝트 설명서
```

## 🎯 커스터마이징

### 색상 변경
`styles.css`에서 다음 CSS 변수를 수정하세요:
```css
:root[data-theme="dark"] {
    --c-charleston: #282928;     /* Charleston Green (기본) */
    --c-darkliver: #515150;      /* Dark Liver (교차) */
    --text: #F1F1F1;             /* 텍스트 색상 */
    --muted: #A9AAA9;            /* 보조 텍스트 */
}
```

### 이미지 변경
`index.html`에서 이미지 URL을 원하는 이미지로 교체하세요:
```html
<img src="your-image-url.jpg" alt="Description">
```

### 텍스트 수정
각 섹션의 텍스트를 개인 정보에 맞게 수정하세요.

## 📱 반응형 디자인

- **데스크톱**: 1200px 이상
- **태블릿**: 768px - 1199px
- **모바일**: 767px 이하

## 🌟 주요 애니메이션

- 스크롤 시 섹션 페이드인
- 버튼 호버 효과
- 타이핑 효과
- 패럴랙스 스크롤
- 모바일 네비게이션 토글
- 섹션 교차 배경 전환
- 비디오 썸네일 호버 효과

## 📞 연락처

프로젝트에 대한 문의사항이 있으시면 언제든 연락주세요!

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

---

**참고**: 이 웹사이트는 소셜 미디어 매니저와 콘텐츠 크리에이터를 위한 포트폴리오 템플릿입니다. 개인 브랜딩과 전문성을 효과적으로 전달할 수 있도록 설계되었습니다. # jiu_chuchu
