# 샘플데쉬보드

이 문서는 저장소를 처음 받은 개발자가 프로젝트를 확인하고, 로컬에서 실행한 뒤, 화면과 컴포넌트를 찾아가며 작업을 시작할 수 있도록 정리한 매뉴얼입니다.

같은 내용을 브라우저에서 보려면 `readme.html`을 엽니다. 이 파일은 개발 서버 없이 로컬에서 열 수 있고, 사이트가 실행 중이면 `/readme.html`로도 볼 수 있습니다. 사이드바의 README 메뉴를 누르면 새 창으로 열립니다.

이 프로젝트는 퍼블리셔와 개발자가 함께 쓰기 위한 **샘플 대시보드**입니다. 화면과 데이터는 확인용이며, 로그인은 브라우저 세션으로 동작합니다.

## 처음 확인할 순서

1. 아래 [실행 방법](#실행 방법)대로 개발 서버를 켭니다.
2. [로그인](#로그인) 계정으로 들어갑니다.
3. 대시보드와 왼쪽 메뉴 화면을 둘러봅니다.
4. `/components`에서 컴포넌트 예시를 봅니다.
5. 쓰고 싶은 컴포넌트는 `src/components/ui/` 파일 상단의 한글 주석에서 prop을 확인합니다.
6. 샘플 화면은 `src/publish/`, 실제 개발은 `src/app/`에서 작업합니다.

## 실행 방법

Node.js와 npm이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 개발 서버 주소를 엽니다. 기본 주소는 `http://localhost:5173/`입니다.

기타 명령:

```bash
npm run typecheck
npm run lint
npm run format
npm run build
npm run preview
```

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run typecheck` | TypeScript 검사 |
| `npm run lint` | ESLint 검사 |
| `npm run format` | Prettier로 코드 정리 |
| `npm run build` | 타입 검사 후 배포용 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |

## 로그인

처음 접속하면 `/login`으로 이동합니다.

공개 샘플 계정:

- 아이디: `admin@comeprima.co.kr`
- 비밀번호: `sample`

로그인 상태는 `sessionStorage`의 `sample-dashboard-session`에 저장됩니다. 계정 정보는 `src/lib/session.ts`에 있습니다. 헤더와 사이드바의 계정 메뉴에서 로그아웃하면 다시 로그인 화면으로 이동합니다. 로그인하지 않은 상태로 다른 주소에 들어가면 로그인 화면으로 돌아갑니다.

## 어디를 보면 되나

| 알고 싶은 것 | 볼 곳 |
| --- | --- |
| 화면이 어떻게 보이는지 | 실행 중인 사이트, `/components` |
| 컴포넌트 prop과 기본값 | `src/components/ui/*.tsx` 상단 한글 주석 |
| 컴포넌트 사용 예시 | `src/publish/catalog/*-example.tsx`, `/components#button` |
| 페이지 주소 | `src/lib/app-routes.ts` |
| 로그인 처리 | `src/lib/session.ts`, `src/publish/pages/login-page.tsx` |
| 화면 뼈대 | `src/App.tsx`, `src/components/layout/` |
| 색과 테마 | `src/styles/index.css`, `src/lib/color-tokens.ts` |
| 본문 타이포그래피 | `src/styles/typeset.css`, `/components#typeset` |
| 경로 별칭 | `@/`는 `src/`를 가리킵니다. 설정은 `vite.config.ts`, `tsconfig.app.json` |

```tsx
import { Button } from "@/components/ui/button"
```

## 컴포넌트 prop은 파일 주석을 보면 됩니다

`src/components/ui/`의 각 파일은 import 바로 아래에 한글 주석이 있습니다. 그 컴포넌트가 하는 일, 주요 prop, 기본값, 하위 컴포넌트 사용법이 적혀 있습니다. 화면에서 모양을 확인한 뒤에는 해당 파일 주석을 보고 prop을 넣으면 됩니다.

찾는 방법:

1. `/components`에서 예시를 확인합니다. 주소는 `/components#button`처럼 컴포넌트 이름을 붙입니다.
2. 같은 이름의 파일을 엽니다. 예: 버튼은 `src/components/ui/button.tsx`
3. 파일 맨 위 주석에서 prop 이름과 기본값을 확인합니다.
4. 예시 코드는 `src/publish/catalog/button-example.tsx`처럼 `*-example.tsx`를 참고합니다.

### 예: 버튼

파일: `src/components/ui/button.tsx`

```tsx
/**
 * 버튼.
 *
 * - `variant`: `default` | `outline` | `secondary` | `ghost` | `destructive` | `link`. 기본값 `default`.
 * - `size`: `default` | `xs` | `sm` | `lg` | `icon` | `icon-xs` | `icon-sm` | `icon-lg`. 기본값 `default`.
 * - `disabled`: true이면 클릭과 포커스를 막습니다.
 * - `render`: 다른 요소로 바꿉니다. 예: `render={<a href="/" />}`.
 * - `nativeButton`: `render`가 버튼이 아닐 때 false로 둡니다.
 * - `className`: 추가 스타일.
 * - `type`: 폼 안에서는 `button` 또는 `submit`을 지정합니다.
 */
```

주석에 나온 값을 그대로 씁니다.

```tsx
import { Button } from "@/components/ui/button"

<Button variant="outline" size="sm">저장</Button>
<Button variant="ghost" size="icon" aria-label="검색" />
```

화면 예시는 `/components#button`에서 볼 수 있습니다.

### 예: 대화상자

파일: `src/components/ui/dialog.tsx`

```tsx
/**
 * 대화상자. 현재 화면 위에 내용을 띄웁니다.
 *
 * Dialog
 * - `open` / `defaultOpen`: 열림 상태. 제어하려면 `open`과 `onOpenChange`를 함께 씁니다.
 * - `onOpenChange`: 열림 상태가 바뀔 때 호출됩니다.
 * - `modal`: `true`(기본)이면 뒤를 막고, `false`이면 비모달, `'trap-focus'`이면 포커스만 가둡니다.
 * - `disablePointerDismissal`: true이면 바깥을 눌러도 닫히지 않습니다.
 *
 * DialogTrigger / DialogClose
 * - 열기·닫기 요소입니다. 버튼을 쓰려면 `render={<Button />}`를 지정합니다.
 *
 * DialogContent
 * - `showCloseButton`: 오른쪽 위 닫기 버튼. 기본값 true.
 * - 모달이 아니면 배경 오버레이를 그리지 않습니다.
 *
 * DialogFooter
 * - `showCloseButton`: 바닥글에 닫기 버튼을 넣을지. 기본값 false.
 *
 * DialogTitle / DialogDescription
 * - 접근성을 위해 제목은 넣는 것이 좋습니다.
 */
```

주석을 보고 아래처럼 조합합니다.

```tsx
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>열기</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>저장할까요?</DialogTitle>
      <DialogDescription>변경 내용을 저장합니다.</DialogDescription>
    </DialogHeader>
    <DialogFooter showCloseButton>닫기</DialogFooter>
  </DialogContent>
</Dialog>
```

화면 예시는 `/components#dialog`에서 볼 수 있습니다.

### 예: 선택

파일: `src/components/ui/select.tsx`

```tsx
/**
 * 선택. 목록에서 값을 고릅니다.
 *
 * Select
 * - `items`: `{ label, value }` 목록. placeholder 항목은 `value: null`을 씁니다.
 * - `value` / `defaultValue` / `onValueChange`.
 * - `multiple`: 여러 값을 고릅니다.
 * - `disabled` / `required` / `name`.
 *
 * SelectTrigger
 * - `size`: `default` 또는 `sm`.
 * - children으로 SelectValue를 넣습니다.
 *
 * SelectValue
 * - 선택된 값의 글자를 보여 줍니다. `placeholder`를 받을 수 있습니다.
 *
 * SelectContent
 * - `side`: 기본값 `bottom`.
 * - `align`: 기본값 `center`.
 * - `alignItemWithTrigger`: 선택 항목을 트리거에 맞춥니다. 기본값 true.
 *
 * SelectItem
 * - `value`: 항목 값. `disabled`로 선택을 막을 수 있습니다.
 *
 * SelectGroup / SelectLabel / SelectSeparator
 * - 그룹, 그룹 이름, 구분선입니다.
 */
```

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

<Select
  items={[
    { label: "선택하세요", value: null },
    { label: "서울", value: "seoul" },
    { label: "부산", value: "busan" },
  ]}
  defaultValue="seoul"
>
  <SelectTrigger size="sm">
    <SelectValue placeholder="지역" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="seoul">서울</SelectItem>
    <SelectItem value="busan">부산</SelectItem>
  </SelectContent>
</Select>
```

화면 예시는 `/components#select`에서 볼 수 있습니다.

### 예: 사이드바

파일: `src/components/ui/sidebar.tsx`

```tsx
/**
 * 사이드바. 앱 옆 탐색 메뉴입니다. SidebarProvider 안에서 사용합니다.
 *
 * SidebarProvider
 * - `defaultOpen`: 처음 펼침 여부. 기본값 true.
 * - `open` / `onOpenChange`: 펼침 상태를 바깥에서 제어합니다.
 *
 * Sidebar
 * - `side`: `left`(기본) 또는 `right`.
 * - `variant`: `sidebar` | `floating` | `inset`.
 * - `collapsible`: `offcanvas` | `icon` | `none`. 기본값 `offcanvas`.
 *
 * SidebarTrigger / SidebarRail
 * - 열고 닫는 버튼과 가장자리 레일입니다.
 *
 * SidebarMenuButton
 * - `isActive`: 현재 메뉴.
 * - `tooltip`: 아이콘만 보일 때 툴팁. 문자열 또는 TooltipContent prop.
 * - `variant`: `default` | `outline`.
 * - `size`: `default` | `sm` | `lg`.
 * - `render`: 링크로 바꿉니다.
 *
 * SidebarMenuAction
 * - `showOnHover`: 마우스를 올렸을 때만 보여 줍니다.
 *
 * SidebarMenuSubButton
 * - `size`: `sm` | `md`. `isActive`.
 *
 * useSidebar
 * - `state`, `open`, `toggleSidebar`, `isMobile`을 읽습니다.
 */
```

이 앱의 실제 사이드바는 `src/components/layout/app-sidebar.tsx`에서 `variant="inset"`으로 씁니다.

```tsx
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

<SidebarProvider defaultOpen>
  <Sidebar variant="floating" collapsible="icon">
    <SidebarContent>{/* 메뉴 */}</SidebarContent>
  </Sidebar>
  <SidebarTrigger />
</SidebarProvider>
```

화면 예시는 `/components#sidebar`에서 볼 수 있습니다. 기본, 아이콘, 인셋, 플로팅 사이드바가 한 페이지에 있습니다. 예전 주소 `/components#sidebar-icon`, `/components#sidebar-inset`, `/components#sidebar-floating`으로 들어오면 `/components#sidebar`로 바뀝니다.

### 예: 타이포그래피

파일: `src/styles/typeset.css`

타이포그래피는 React 컴포넌트가 아니라 CSS입니다. 마크다운이나 HTML 본문을 아래처럼 감싸면 제목, 문단, 목록, 코드가 스타일됩니다.

```tsx
<article className="typeset typeset-docs">
  <h1>배포 안내</h1>
  <p>본문입니다.</p>
</article>
```

- `.typeset`: 스타일을 켭니다.
- `.typeset-docs`: 문서용. 본문 15px, 줄 간격 1.75.
- `.typeset-chat`: 채팅용. 줄 간격 1.6, 블록 간격 1em.
- `--typeset-size`: 본문 글자 크기. 제목은 이 값에 대한 비율로 커집니다.
- `.not-typeset`: 안쪽 컴포넌트 스타일을 그대로 둡니다.

화면 예시는 `/components#typeset`에서 볼 수 있습니다. 그곳에는 제목 1~6, 본문, 코드의 크기 체계와 14px, 15px, 18px 본문 단계가 있습니다.

### 예: 시간 선택

파일: `src/components/ui/time-picker.tsx`

```tsx
/**
 * 시간 선택. 시계 원판에서 시와 분을 고릅니다.
 *
 * - `id`: Label의 `htmlFor`와 연결합니다.
 * - `hourCycle`: `24h`이면 24시간 원판, `12h`이면 오전·오후와 12시간 원판입니다. 기본값 `24h`.
 * - `value` / `defaultValue`: `HH:mm` 형식의 24시간 값입니다.
 * - `onValueChange`: 확인하거나 입력 값이 바뀔 때 호출됩니다. 항상 `HH:mm`입니다.
 * - `disabled`: 입력과 시계 열기를 막습니다.
 * - `placeholder`: 안내 문구. 기본값 `시간 선택`.
 * - `className`: 추가 스타일.
 */
```

```tsx
import { TimePicker } from "@/components/ui/time-picker"

<TimePicker id="start-time" defaultValue="10:30" />
<TimePicker id="start-time-period" hourCycle="12h" defaultValue="10:30" />
```

`12h`이면 입력에 `오전 10:30`처럼 오전·오후가 앞에 오고, 선택 창에서도 오전·오후가 시·분 왼쪽에 있습니다. 화면 예시는 `/components#time-picker`에서 볼 수 있습니다.

### 컴포넌트 파일 목록

아래 항목도 같은 방식으로 확인하면 됩니다. UI 파일은 상단 주석을 보고, 타이포그래피는 `src/styles/typeset.css` 상단 주석을 봅니다. 예시 주소의 `#` 뒤 이름은 목록의 예시 칸과 같습니다.

| 컴포넌트 | 파일 | 예시 |
| --- | --- | --- |
| 경로 | `src/components/ui/breadcrumb.tsx` | `/components#breadcrumb` |
| 구분선 | `src/components/ui/separator.tsx` | `/components#separator` |
| 기본 선택 | `src/components/ui/native-select.tsx` | `/components#native-select` |
| 내비게이션 메뉴 | `src/components/ui/navigation-menu.tsx` | `/components#navigation-menu` |
| 달력 | `src/components/ui/calendar.tsx`, `src/components/ui/popover.tsx` | `/components#calendar` |
| 대화상자 | `src/components/ui/dialog.tsx` | `/components#dialog` |
| 데모 | `src/publish/catalog/demo.tsx` | `/components#demo` |
| 데이터 표 | `src/publish/pages/data-table.tsx` | `/components#data-table` |
| 드롭다운 메뉴 | `src/components/ui/dropdown-menu.tsx` | `/components#dropdown-menu` |
| 라디오 그룹 | `src/components/ui/radio-group.tsx` | `/components#radio-group` |
| 레이블 | `src/components/ui/label.tsx` | `/components#label` |
| 마커 | `src/components/ui/marker.tsx` | `/components#marker` |
| 말풍선 | `src/components/ui/bubble.tsx` | `/components#bubble` |
| 메뉴바 | `src/components/ui/menubar.tsx` | `/components#menubar` |
| 메시지 | `src/components/ui/message.tsx` | `/components#message` |
| 메시지 스크롤 | `src/components/ui/message-scroller.tsx` | `/components#message-scroller` |
| 명령 | `src/components/ui/command.tsx` | `/components#command` |
| 미터 | `src/components/ui/meter.tsx` | `/components#meter` |
| 방향 | `src/components/ui/direction.tsx` | `/components#direction` |
| 배지 | `src/components/ui/badge.tsx` | `/components#badge` |
| 버튼 | `src/components/ui/button.tsx` | `/components#button` |
| 버튼 그룹 | `src/components/ui/button-group.tsx` | `/components#button-group` |
| 빈 상태 | `src/components/ui/empty.tsx` | `/components#empty` |
| 사이드바 | `src/components/ui/sidebar.tsx` | `/components#sidebar` |
| 서랍 | `src/components/ui/drawer.tsx` | `/components#drawer` |
| 선택 | `src/components/ui/select.tsx` | `/components#select` |
| 설문 | `src/components/ui/questionnaire.tsx` | `/components#questionnaire` |
| 소너 | `src/components/ui/sonner.tsx` | `/components#sonner` |
| 숫자 입력 | `src/components/ui/number-field.tsx` | `/components#number-field` |
| 스위치 | `src/components/ui/switch.tsx` | `/components#switch` |
| 스켈레톤 | `src/components/ui/skeleton.tsx` | `/components#skeleton` |
| 스크롤 영역 | `src/components/ui/scroll-area.tsx` | `/components#scroll-area` |
| 스피너 | `src/components/ui/spinner.tsx` | `/components#spinner` |
| 슬라이더 | `src/components/ui/slider.tsx` | `/components#slider` |
| 시간 선택 | `src/components/ui/time-picker.tsx`, `src/components/ui/input-group.tsx` | `/components#time-picker` |
| 시트 | `src/components/ui/sheet.tsx` | `/components#sheet` |
| 아바타 | `src/components/ui/avatar.tsx` | `/components#avatar` |
| 아이콘 | `src/publish/catalog/icon-gallery.tsx` | `/components#icons` |
| 아코디언 | `src/components/ui/accordion.tsx` | `/components#accordion` |
| 알림 | `src/components/ui/alert.tsx` | `/components#alert` |
| 알림 대화상자 | `src/components/ui/alert-dialog.tsx` | `/components#alert-dialog` |
| 인증번호 입력 | `src/components/ui/input-otp.tsx` | `/components#input-otp` |
| 입력 | `src/components/ui/input.tsx` | `/components#input` |
| 입력 그룹 | `src/components/ui/input-group.tsx` | `/components#input-group` |
| 자동완성 | `src/components/ui/autocomplete.tsx` | `/components#autocomplete` |
| 접기 | `src/components/ui/collapsible.tsx` | `/components#collapsible` |
| 진행률 | `src/components/ui/progress.tsx` | `/components#progress` |
| 차트 | `src/components/ui/chart.tsx` | `/components#chart` |
| 첨부 | `src/components/ui/attachment.tsx` | `/components#attachment` |
| 체크박스 | `src/components/ui/checkbox.tsx` | `/components#checkbox` |
| 체크박스 그룹 | `src/components/ui/checkbox-group.tsx` | `/components#checkbox-group` |
| 카드 | `src/components/ui/card.tsx` | `/components#card` |
| 카운트다운 | `src/components/ui/countdown.tsx` | `/components#countdown` |
| 캐러셀 | `src/components/ui/carousel.tsx` | `/components#carousel` |
| 컨텍스트 메뉴 | `src/components/ui/context-menu.tsx` | `/components#context-menu` |
| 컴포넌트 | `src/publish/catalog/component-example.tsx` | `/components#component-example` |
| 코드 블록 | `src/components/ui/code-block.tsx` | `/components#code-block` |
| 콤보박스 | `src/components/ui/combobox.tsx` | `/components#combobox` |
| 크기 조절 | `src/components/ui/resizable.tsx` | `/components#resizable` |
| 키보드 | `src/components/ui/kbd.tsx` | `/components#kbd` |
| 타이포그래피 | `src/styles/typeset.css` | `/components#typeset` |
| 탭 | `src/components/ui/tabs.tsx` | `/components#tabs` |
| 텍스트 영역 | `src/components/ui/textarea.tsx` | `/components#textarea` |
| 토글 | `src/components/ui/toggle.tsx` | `/components#toggle` |
| 토글 그룹 | `src/components/ui/toggle-group.tsx` | `/components#toggle-group` |
| 토스트 | `src/components/ui/toast.tsx` | `/components#toast` |
| 툴바 | `src/components/ui/toolbar.tsx` | `/components#toolbar` |
| 툴팁 | `src/components/ui/tooltip.tsx` | `/components#tooltip` |
| 트레이스 | `src/components/ui/trace.tsx` | `/components#trace` |
| 팝오버 | `src/components/ui/popover.tsx` | `/components#popover` |
| 페이지네이션 | `src/components/ui/pagination.tsx` | `/components#pagination` |
| 폼 | `src/components/ui/form.tsx` | `/components#form` |
| 표 | `src/components/ui/table.tsx` | `/components#table` |
| 필드 | `src/components/ui/field.tsx` | `/components#field` |
| 필드셋 | `src/components/ui/fieldset.tsx` | `/components#fieldset` |
| 항목 | `src/components/ui/item.tsx` | `/components#item` |
| 호버 카드 | `src/components/ui/hover-card.tsx` | `/components#hover-card` |
| 화면 비율 | `src/components/ui/aspect-ratio.tsx` | `/components#aspect-ratio` |

예시를 만들 때는 원본 파일을 복사하지 말고, 원본에 prop을 바꿔 씁니다. 새 UI 부품이 필요하면 아래처럼 추가합니다. 파일은 `src/components/ui/`에 생깁니다.

```bash
npx shadcn@latest add button
```

## 기술 구성

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui, Base UI (`@base-ui/react`)
- 아이콘: Lucide
- 스타일 설정: `components.json`의 `"style": "base-nova"`

### React, shadcn, Base UI의 관계

React가 화면을 그리는 기반이고, Base UI가 동작과 접근성을 맡고, shadcn이 그 위에 이 프로젝트용 스타일과 조합을 입힌 구조입니다.

| 층 | 역할 | 이 프로젝트에서 |
| --- | --- | --- |
| **React** | 컴포넌트, 상태, 렌더링 | `react` 19 |
| **Base UI** | 버튼, 대화상자, 선택 같은 동작 | `@base-ui/react` |
| **shadcn/ui** | Base UI를 감싼 디자인된 컴포넌트 소스 | `src/components/ui` |

화면 코드는 `@/components/ui/...`를 씁니다. 호출 순서는 예제 화면 → shadcn 컴포넌트 → Base UI 프리미티브 → React입니다.

캐러셀은 `embla-carousel-react`, 달력은 `react-day-picker`, 차트는 `recharts`, 시계 원판은 `timepicker-ui`를 씁니다. 메시지, 말풍선, 트레이스 예시는 AI SDK를 씁니다. Base UI는 상호작용이 복잡한 기본 컨트롤에 쓰입니다.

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
  main.tsx              앱 시작점. 테마, 툴팁, 토스트를 감쌈
```

루트에서 함께 보면 좋은 파일:

| 파일 | 내용 |
| --- | --- |
| `package.json` | 의존성과 실행 명령 |
| `vite.config.ts` | `@/` 별칭, Tailwind, 아이콘 목록 |
| `components.json` | shadcn 스타일과 경로 |
| `index.html` | 앱 HTML |
| `readme.html` | 이 매뉴얼의 브라우저용 파일 |
| `public/` | 로그인 배경, README, 정적 파일 |

### 공통 원본 컴포넌트

`src/components/ui/`에 있습니다. 퍼블리셔와 개발자가 같이 씁니다. prop 설명은 각 파일 상단 주석에 있습니다.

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
| `/readme.html` | 이 안내 문서 | `readme.html`, `public/readme.html` |

`/components`만 한 페이지에서 스크롤하며 보고, 각 예시는 `#button`처럼 주소 뒤 앵커로 이동합니다. 나머지 메뉴는 각각 독립된 페이지입니다.

예전 주소 `/#lifecycle`, `/#button`으로 들어오면 새 주소로 바뀝니다. 예전 사이드바 예시 주소 `/components#sidebar-icon`, `/components#sidebar-inset`, `/components#sidebar-floating`도 `/components#sidebar`로 바뀝니다.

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
- 표는 필터, 페이지 이동, 행 순서 변경을 보여 줍니다.
- 표의 **항목** 머리글을 누르면 가나다순, **목표** 머리글을 누르면 숫자순으로 정렬됩니다. 한 번 더 누르면 반대 방향입니다.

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

- 아이콘 목록 `/components#icons`
- 데모 화면 `/components#demo`
- 컴포넌트 조합 `/components#component-example`
- 아코디언, 버튼, 달력 등 개별 컴포넌트 예시
- 데이터 표, 시간 선택, 타이포그래피 예시
- 사이드바 예시는 기본, 아이콘, 인셋, 플로팅을 `/components#sidebar`에서 함께 봅니다.
- 예시는 화면 너비에 따라 1, 2, 3, 4, 6단으로 배열됩니다.

달력은 일, 월, 화, 수, 목, 금, 토 순서로 시작합니다. 기본 로케일과 시작 요일은 `src/components/ui/calendar.tsx` 주석과 구현을 보면 됩니다.

날짜 선택은 달력과 팝오버를 조합합니다. `/components#calendar`에서 간단한 날짜 선택, 기간 선택, 드롭다운 날짜 선택, 입력 예시를 볼 수 있습니다.

시간 선택은 `/components#time-picker`에서 기본 시간 입력, 24시간 시계 원판, 오전·오후 12시간 시계 원판을 볼 수 있습니다. `hourCycle`이 `24h`이면 24시간 원판이고, `12h`이면 오전·오후와 12시간 원판입니다. 값은 항상 `HH:mm` 형식입니다.

카운트다운은 목표일까지 남은 년·월·일을 보여 줍니다. `/components#countdown`에서 목표일을 바꿔 확인할 수 있습니다.

데이터 표는 `src/publish/pages/data-table.tsx`입니다. `/components#data-table`과 대시보드에서 같은 표를 씁니다. 항목과 목표 열만 정렬할 수 있습니다.

타이포그래피는 `/components#typeset`에서 문서, 채팅, 글자 크기 체계를 볼 수 있습니다.

### 공통 화면 기능

- 라이트, 다크, 자동 테마
- 컬러 토큰 변경. 뉴트럴, 블루, 바이올렛, 그린, 오렌지, 로즈, 직접 지정
- 사이드바 접기
- 헤더와 사이드바의 계정 메뉴
- 프로필 수정 대화상자
- 로그아웃
- 사이드바 README 메뉴는 이 안내 문서를 새 창으로 엽니다.

## 작업할 때 지킬 점

- 공통 모양을 바꿀 때는 `src/components/ui/`를 수정합니다.
- 컴포넌트 prop을 확인할 때는 해당 파일 상단 한글 주석을 봅니다.
- 샘플 화면을 바꿀 때는 `src/publish/`를 수정합니다.
- 실제 서비스 화면과 서버 연동은 `src/app/`에 추가합니다.
- 퍼블리싱 화면을 실제 기능 파일로 덮어쓰지 않습니다.
- 퍼블리싱이 끝나면 Figma 원본을 완성 화면에 1:1로 맞추고, 사이즈·컬러·폰트·라운드·섀도 토큰을 Primitive로 등록해 전달합니다.
- 금액, 날짜, 달력 시작 요일처럼 이미 맞춘 표시 규칙은 유지합니다.

## 실제 개발을 시작할 때

1. 퍼블리셔가 `src/publish/pages/`에서 화면을 확정하고, 같은 화면의 Figma 원본을 1:1로 전달합니다. 원본에는 사이즈, 컬러, 폰트, 라운드, 섀도 토큰이 Primitive로 등록되어 있습니다.
2. 개발자가 같은 UI를 `src/app/pages/`에 새로 저장합니다.
3. `src/App.tsx`의 해당 주소가 `src/app/pages/` 화면을 보도록 바꿉니다.
4. 서버 연동은 `src/app/api/`, 기능 로직은 `src/app/features/`에 둡니다.
5. 버튼, 입력, 대화상자 같은 UI는 계속 `src/components/ui/`를 사용하고, prop은 각 파일 주석을 참고합니다.

이렇게 나누면 디자인 확인용 화면과 실제 운영 화면이 한 파일에 섞이지 않습니다.

## Figma 원본 전달

퍼블리싱 작업이 끝나면 Figma 원본을 완성된 퍼블리싱 화면에 맞추어 1:1로 제공합니다.

- 완성된 퍼블리싱 화면과 Figma 원본의 배치, 크기, 문구를 같게 맞춥니다.
- 사이즈, 컬러, 폰트, 라운드, 섀도 등 토큰값은 Primitive로 등록합니다.
- 등록한 Primitive를 원본에 적용한 뒤 전달합니다.

---

작성 및 수정 : 박준화 (2026.12.23)
