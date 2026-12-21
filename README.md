# 샘플데쉬보드

처음 이 저장소를 받은 개발자가 폴더 구조, 화면 구성, 기능을 파악할 수 있도록 정리한 안내입니다.

같은 내용을 브라우저에서 바로 보려면 `readme.html`을 엽니다. 이 파일은 React나 개발 서버 없이 로컬에서 열 수 있고, 사이트가 실행 중이면 `/readme.html` 주소로도 볼 수 있습니다. 사이드바의 README 메뉴를 누르면 새 창으로 열립니다.

이 프로젝트는 실제 서비스가 아니라, 퍼블리셔와 개발자가 함께 쓰기 위한 **샘플 대시보드**입니다. 화면과 데이터는 확인용이며, 로그인도 브라우저 세션으로만 동작합니다.

## 기술 구성

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui, Base UI (`@base-ui/react`)
- 아이콘: Lucide

경로 별칭 `@/`는 `src/`를 가리킵니다.

```tsx
import { Button } from "@/components/ui/button"
```

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 개발 서버 주소를 엽니다. 기본 확인 주소는 `http://127.0.0.1:5174/`입니다.

기타 명령:

```bash
npm run typecheck
npm run lint
npm run build
```

## 로그인

처음 접속하면 `/login`으로 이동합니다.

공개 샘플 계정:

- 아이디: `admin@comeprima.co.kr`
- 비밀번호: `sample`

로그인 상태는 `sessionStorage`의 `sample-dashboard-session`에 저장됩니다. 헤더 계정 메뉴와 사이드바 계정 메뉴의 로그아웃을 누르면 다시 로그인 화면으로 이동합니다. 로그인하지 않은 상태로 다른 주소에 들어가면 로그인 화면으로 돌아갑니다.

## 폴더 구조

역할이 섞이지 않도록 공통 UI, 퍼블리싱, 실제 개발 공간을 나눴습니다.

```text
src/
  components/
    ui/                 공통 원본 컴포넌트. 버튼, 입력, 아코디언 등
    layout/             사이드바, 헤더, 테마처럼 화면 뼈대
  publish/              퍼블리셔 작업 공간
    catalog/            컴포넌트 가이드와 예시
    pages/              퍼블리싱용 화면. 샘플 데이터만 사용
    mocks/              대시보드 샘플 데이터
  app/                  개발자 작업 공간
    pages/              실제 서비스 화면을 저장할 위치
    features/           로그인, 검색, 저장 같은 실제 기능
    api/                서버 연동
  hooks/                공통 React 훅
  lib/                  라우팅, 세션, 공통 유틸
  styles/               전역 스타일과 색 토큰
  App.tsx               로그인 여부와 주소에 따라 화면을 고름
  main.tsx              앱 시작점
```

### 공통 원본 컴포넌트

`src/components/ui/`에 있습니다. 퍼블리셔와 개발자가 같이 씁니다.

예시를 만들 때는 원본을 복사하지 말고, 원본에 prop을 바꿔 씁니다.

```tsx
<Button variant="outline" size="sm">저장</Button>
```

새 UI 부품이 필요하면 아래처럼 추가합니다. 파일은 `src/components/ui/`에 생깁니다.

```bash
npx shadcn@latest add button
```

### 퍼블리셔 공간

`src/publish/`는 화면을 확인하고 샘플을 만드는 공간입니다.

- `catalog/`: `/components` 페이지에 보이는 예시입니다. 각 예시는 원본 컴포넌트를 가져와 모양과 상태를 보여 줍니다.
- `pages/`: 로그인, 대시보드, 메뉴 화면입니다. 지금 사이트에서 보이는 화면이 여기에 있습니다.
- `mocks/`: 대시보드 표에 쓰는 샘플 JSON입니다.

퍼블리싱 화면에는 서버 요청을 넣지 않습니다. 배치, 문구, 샘플 데이터만 다룹니다.

### 개발자 공간

`src/app/`는 실제 개발이 시작되면 쓰는 공간입니다. 지금은 비어 있습니다.

개발이 진행되면 실제 화면은 `src/app/pages/`에 따로 저장합니다. 퍼블리싱 화면은 “이렇게 보여야 한다”는 기준으로 남기고, 실제 화면에는 API, 권한, 로딩, 오류 처리를 붙입니다.

실제 화면에서도 버튼이나 입력은 `src/components/ui/`의 원본을 그대로 사용합니다.

## 사이트 구조

주소는 `src/lib/app-routes.ts`에서 관리합니다. 왼쪽 사이드바 메뉴와 연결됩니다.

| 주소 | 화면 | 파일 |
| --- | --- | --- |
| `/login` | 로그인 | `src/publish/pages/login-page.tsx` |
| `/` | 대시보드 | `src/publish/pages/dashboard-page.tsx` |
| `/lifecycle` | 라이프사이클 | `src/publish/pages/menu-pages.tsx` |
| `/analytics` | 분석 | `src/publish/pages/menu-pages.tsx` |
| `/projects` | 프로젝트 | `src/publish/pages/menu-pages.tsx` |
| `/team` | 팀 | `src/publish/pages/menu-pages.tsx` |
| `/library` | 데이터 라이브러리 | `src/publish/pages/menu-pages.tsx` |
| `/reports` | 보고서 | `src/publish/pages/menu-pages.tsx` |
| `/assistant` | 문서 도우미 | `src/publish/pages/menu-pages.tsx` |
| `/settings` | 설정 | `src/publish/pages/menu-pages.tsx` |
| `/help` | 도움말 | `src/publish/pages/menu-pages.tsx` |
| `/search` | 검색 | `src/publish/pages/menu-pages.tsx` |
| `/components` | Base UI 컴포넌트 가이드 | `src/publish/catalog/component-catalog.tsx` |
| `/readme.html` | 프로젝트 안내 문서 | `readme.html`, `public/readme.html` |

`/components`만 한 페이지에서 스크롤하며 보고, 각 예시는 `#button`처럼 주소 뒤 앵커로 이동합니다. 나머지 메뉴는 각각 독립된 페이지입니다.

예전 주소 `/#lifecycle`, `/#button`으로 들어오면 새 주소로 바뀝니다.

화면 뼈대는 다음과 같습니다.

1. 로그인하지 않았으면 로그인 화면만 보여 줍니다.
2. 로그인하면 사이드바, 헤더, 본문이 있는 대시보드 틀이 열립니다.
3. `src/App.tsx`가 현재 주소를 보고 해당 페이지를 본문에 넣습니다.

## 주요 기능

### 로그인 화면

- 서울 야경 항공 사진 배경 위에 로그인 카드가 있습니다.
- 로고와 `샘플데쉬보드` 제목은 세로로 가운데 정렬됩니다.
- 카드 아래에 공개 샘플 아이디와 비밀번호가 적혀 있습니다.

### 대시보드

- 요약 카드, 기간별 차트, 문서 표가 있습니다.
- 금액은 원화로 표시합니다.
- 날짜는 `yyyy.MM.dd` 형식입니다.
- 표는 정렬, 필터, 페이지 이동, 행 순서 변경을 보여 줍니다.

### 메뉴 페이지

각 메뉴는 샘플 내용으로 채워져 있습니다.

- 라이프사이클: 단계별 진행 안내
- 분석: 채널 지표
- 프로젝트: 진행 중인 작업 목록
- 팀: 구성원과 역할
- 데이터 라이브러리: 보관 데이터
- 보고서: 기간별 리포트
- 문서 도우미: 이 프로젝트 기술 안내
- 설정: 알림과 환경설정 샘플
- 도움말: 자주 묻는 질문
- 검색: 메뉴 이름과 설명 검색

### 컴포넌트 가이드

`/components`에서 Base UI 컴포넌트 예시를 볼 수 있습니다.

- 아이콘 목록
- 데모 화면
- 아코디언, 버튼, 달력 등 개별 컴포넌트 예시
- 예시는 화면 너비에 따라 1, 2, 3, 4, 6단으로 배열됩니다.

달력은 일, 월, 화, 수, 목, 금, 토 순서로 시작합니다.

### 공통 화면 기능

- 라이트, 다크, 자동 테마
- 컬러 토큰 변경
- 사이드바 접기
- 헤더와 사이드바의 계정 메뉴
- 프로필 수정 대화상자
- 로그아웃
- 사이드바 README 메뉴, 새 창으로 안내 문서 열기

## 작업할 때 지킬 점

- 공통 모양을 바꿀 때는 `src/components/ui/`를 수정합니다.
- 샘플 화면을 바꿀 때는 `src/publish/`를 수정합니다.
- 실제 서비스 화면과 서버 연동은 `src/app/`에 추가합니다.
- 퍼블리싱 화면을 실제 기능 파일로 덮어쓰지 않습니다.
- 금액, 날짜, 달력 시작 요일처럼 이미 맞춘 표시 규칙은 유지합니다.

## 실제 개발을 시작할 때

1. 퍼블리셔가 `src/publish/pages/`에서 화면을 확정합니다.
2. 개발자가 같은 UI를 `src/app/pages/`에 새로 저장합니다.
3. `src/App.tsx`의 해당 주소가 `src/app/pages/` 화면을 보도록 바꿉니다.
4. 서버 연동은 `src/app/api/`, 기능 로직은 `src/app/features/`에 둡니다.

이렇게 나누면 디자인 확인용 화면과 실제 운영 화면이 한 파일에 섞이지 않습니다.
