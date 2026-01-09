# 올인원 AI 비서 대시보드

Figma 기획서를 기반으로 구현된 올인원 AI 비서 대시보드 애플리케이션입니다.

## 기능

- 🏠 **왼쪽 사이드바**: 홈, 채팅목록, 도구모음, 저장함
- 👋 **중앙 상단**: 개인화된 인사말, AI 캐릭터, 퀵 버튼 (알약 모양)
- 🔍 **중앙 검색창**: 통합 입력창, 파일 첨부, 웹 검색 모드
- 🎯 **하단 아이콘**: 사주, 이미지제작, GPT-5, 블로그, 자소서
- 🌙 **다크 테마**: 검은색/진한회색 배경, 주황색/흰색 포인트
- ✨ **부드러운 애니메이션**: 호버 효과와 전환 애니메이션

## 기술 스택

- **React 18** - UI 라이브러리
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링
- **Lucide React** - 아이콘

## 설치 및 실행

1. 의존성 설치:
```bash
npm install
```

2. 개발 서버 실행:
```bash
npm run dev
```

3. 브라우저에서 `http://localhost:5173` 접속

## 빌드

프로덕션 빌드:
```bash
npm run build
```

빌드 미리보기:
```bash
npm run preview
```

## 프로젝트 구조

```
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # 메인 대시보드 레이아웃 (4구역 구성)
│   │   ├── Sidebar.jsx        # A. 왼쪽 사이드바 (홈, 채팅목록, 도구모음, 저장함)
│   │   ├── TopSection.jsx    # B. 중앙 상단 (인사말, AI 캐릭터, 퀵 버튼)
│   │   ├── SearchSection.jsx # C. 중앙 검색창 (통합 입력창, 파일 첨부, 웹 검색)
│   │   └── BottomIcons.jsx   # D. 하단 아이콘 (사주, 이미지제작, GPT-5, 블로그, 자소서)
│   ├── App.jsx                # 루트 컴포넌트
│   ├── main.jsx               # 엔트리 포인트
│   └── index.css              # 글로벌 스타일
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 주요 컴포넌트

### Dashboard
4구역 화면 구성으로 직관적인 공간 분할을 제공합니다.

### Sidebar
왼쪽 사이드바로 홈, 채팅목록, 도구모음, 저장함을 제공합니다.

### TopSection
개인화된 인사말과 AI 캐릭터, 알약 모양의 퀵 버튼을 표시합니다.

### SearchSection
넓고 둥근 통합 검색창으로 파일 첨부와 웹 검색 모드를 지원합니다.

### BottomIcons
하단에 스마트폰 앱 아이콘 스타일의 빠른 접근 기능을 제공합니다.

## 디자인 시스템

- **색상**: 검은색/진한회색 배경 (#030712, #111827), 주황색/흰색 포인트 (#f97316)
- **형태**: 모든 요소 둥근 모서리 처리 (rounded-xl, rounded-2xl, rounded-3xl)
- **타이포그래피**: 가독성 높은 산세리프 폰트 (Inter)
- **애니메이션**: 부드러운 호버 효과와 전환 (transition-all duration-200)
