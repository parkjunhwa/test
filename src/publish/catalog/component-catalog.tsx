import * as React from "react"

import AccordionExample from "@/publish/catalog/accordion-example"
import AlertDialogExample from "@/publish/catalog/alert-dialog-example"
import AlertExample from "@/publish/catalog/alert-example"
import AspectRatioExample from "@/publish/catalog/aspect-ratio-example"
import AutocompleteExample from "@/publish/catalog/autocomplete-example"
import IconGallery from "@/publish/catalog/icon-gallery"
import AttachmentExample from "@/publish/catalog/attachment-example"
import AvatarExample from "@/publish/catalog/avatar-example"
import BadgeExample from "@/publish/catalog/badge-example"
import BreadcrumbExample from "@/publish/catalog/breadcrumb-example"
import BubbleExample from "@/publish/catalog/bubble-example"
import ButtonGroupExample from "@/publish/catalog/button-group-example"
import ButtonExample from "@/publish/catalog/button-example"
import CalendarExample from "@/publish/catalog/calendar-example"
import CardExample from "@/publish/catalog/card-example"
import CarouselExample from "@/publish/catalog/carousel-example"
import ChartExample from "@/publish/catalog/chart-example"
import CheckboxExample from "@/publish/catalog/checkbox-example"
import CheckboxGroupExample from "@/publish/catalog/checkbox-group-example"
import CodeBlockExample from "@/publish/catalog/code-block-example"
import CollapsibleExample from "@/publish/catalog/collapsible-example"
import ComboboxExample from "@/publish/catalog/combobox-example"
import CommandExample from "@/publish/catalog/command-example"
import { ComponentExample } from "@/publish/catalog/component-example"
import ContextMenuExample from "@/publish/catalog/context-menu-example"
import { Demo } from "@/publish/catalog/demo"
import DialogExample from "@/publish/catalog/dialog-example"
import DrawerExample from "@/publish/catalog/drawer-example"
import DropdownMenuExample from "@/publish/catalog/dropdown-menu-example"
import EmptyExample from "@/publish/catalog/empty-example"
import { Example, ExampleWrapper } from "@/publish/catalog/example"
import FieldExample from "@/publish/catalog/field-example"
import FieldsetExample from "@/publish/catalog/fieldset-example"
import FormExample from "@/publish/catalog/form-example"
import HoverCardExample from "@/publish/catalog/hover-card-example"
import InputGroupExample from "@/publish/catalog/input-group-example"
import InputOtpExample from "@/publish/catalog/input-otp-example"
import InputExample from "@/publish/catalog/input-example"
import ItemExample from "@/publish/catalog/item-example"
import KbdExample from "@/publish/catalog/kbd-example"
import LabelExample from "@/publish/catalog/label-example"
import MarkerExample from "@/publish/catalog/marker-example"
import MenubarExample from "@/publish/catalog/menubar-example"
import MeterExample from "@/publish/catalog/meter-example"
import MessageExample from "@/publish/catalog/message-example"
import MessageScrollerExample from "@/publish/catalog/message-scroller-example"
import NativeSelectExample from "@/publish/catalog/native-select-example"
import NumberFieldExample from "@/publish/catalog/number-field-example"
import NavigationMenuExample from "@/publish/catalog/navigation-menu-example"
import PaginationExample from "@/publish/catalog/pagination-example"
import PopoverExample from "@/publish/catalog/popover-example"
import ProgressExample from "@/publish/catalog/progress-example"
import QuestionnaireExample from "@/publish/catalog/questionnaire-example"
import RadioGroupExample from "@/publish/catalog/radio-group-example"
import ResizableExample from "@/publish/catalog/resizable-example"
import ScrollAreaExample from "@/publish/catalog/scroll-area-example"
import SelectExample from "@/publish/catalog/select-example"
import SeparatorExample from "@/publish/catalog/separator-example"
import SheetExample from "@/publish/catalog/sheet-example"
import SidebarFloatingExample from "@/publish/catalog/sidebar-floating-example"
import SidebarIconExample from "@/publish/catalog/sidebar-icon-example"
import SidebarInsetExample from "@/publish/catalog/sidebar-inset-example"
import SidebarExample from "@/publish/catalog/sidebar-example"
import SkeletonExample from "@/publish/catalog/skeleton-example"
import SliderExample from "@/publish/catalog/slider-example"
import SonnerExample from "@/publish/catalog/sonner-example"
import SpinnerExample from "@/publish/catalog/spinner-example"
import SwitchExample from "@/publish/catalog/switch-example"
import TableExample from "@/publish/catalog/table-example"
import TabsExample from "@/publish/catalog/tabs-example"
import TextareaExample from "@/publish/catalog/textarea-example"
import ToastExample from "@/publish/catalog/toast-example"
import ToggleGroupExample from "@/publish/catalog/toggle-group-example"
import ToggleExample from "@/publish/catalog/toggle-example"
import ToolbarExample from "@/publish/catalog/toolbar-example"
import TooltipExample from "@/publish/catalog/tooltip-example"
import TraceExample from "@/publish/catalog/trace-example"
import {
  DirectionProvider,
  useDirection,
} from "@/components/ui/direction"

const sections: {
  id: string
  title: string
  sidebar?: boolean
  node: React.ReactNode
}[] = [
  { id: "icons", title: "아이콘", node: <IconGallery /> },
  { id: "demo", title: "데모", node: <Demo /> },
  { id: "component-example", title: "컴포넌트", node: <ComponentExample /> },
  { id: "accordion", title: "아코디언", node: <AccordionExample /> },
  { id: "alert", title: "알림", node: <AlertExample /> },
  { id: "alert-dialog", title: "알림 대화상자", node: <AlertDialogExample /> },
  { id: "aspect-ratio", title: "화면 비율", node: <AspectRatioExample /> },
  { id: "attachment", title: "첨부", node: <AttachmentExample /> },
  { id: "autocomplete", title: "자동완성", node: <AutocompleteExample /> },
  { id: "avatar", title: "아바타", node: <AvatarExample /> },
  { id: "badge", title: "배지", node: <BadgeExample /> },
  { id: "breadcrumb", title: "경로", node: <BreadcrumbExample /> },
  { id: "bubble", title: "말풍선", node: <BubbleExample /> },
  { id: "button", title: "버튼", node: <ButtonExample /> },
  { id: "button-group", title: "버튼 그룹", node: <ButtonGroupExample /> },
  { id: "calendar", title: "달력", node: <CalendarExample /> },
  { id: "card", title: "카드", node: <CardExample /> },
  { id: "carousel", title: "캐러셀", node: <CarouselExample /> },
  { id: "chart", title: "차트", node: <ChartExample /> },
  { id: "checkbox", title: "체크박스", node: <CheckboxExample /> },
  { id: "checkbox-group", title: "체크박스 그룹", node: <CheckboxGroupExample /> },
  { id: "code-block", title: "코드 블록", node: <CodeBlockExample /> },
  { id: "collapsible", title: "접기", node: <CollapsibleExample /> },
  { id: "combobox", title: "콤보박스", node: <ComboboxExample /> },
  { id: "command", title: "명령", node: <CommandExample /> },
  { id: "context-menu", title: "컨텍스트 메뉴", node: <ContextMenuExample /> },
  { id: "dialog", title: "대화상자", node: <DialogExample /> },
  { id: "direction", title: "방향", node: <DirectionExample /> },
  { id: "drawer", title: "서랍", node: <DrawerExample /> },
  {
    id: "dropdown-menu",
    title: "드롭다운 메뉴",
    node: <DropdownMenuExample />,
  },
  { id: "empty", title: "빈 상태", node: <EmptyExample /> },
  { id: "field", title: "필드", node: <FieldExample /> },
  { id: "fieldset", title: "필드셋", node: <FieldsetExample /> },
  { id: "form", title: "폼", node: <FormExample /> },
  { id: "hover-card", title: "호버 카드", node: <HoverCardExample /> },
  { id: "input", title: "입력", node: <InputExample /> },
  { id: "input-group", title: "입력 그룹", node: <InputGroupExample /> },
  { id: "input-otp", title: "인증번호 입력", node: <InputOtpExample /> },
  { id: "item", title: "항목", node: <ItemExample /> },
  { id: "kbd", title: "키보드", node: <KbdExample /> },
  { id: "label", title: "레이블", node: <LabelExample /> },
  { id: "marker", title: "마커", node: <MarkerExample /> },
  { id: "menubar", title: "메뉴바", node: <MenubarExample /> },
  { id: "meter", title: "미터", node: <MeterExample /> },
  { id: "message", title: "메시지", node: <MessageExample /> },
  {
    id: "message-scroller",
    title: "메시지 스크롤",
    node: <MessageScrollerExample />,
  },
  {
    id: "native-select",
    title: "기본 선택",
    node: <NativeSelectExample />,
  },
  { id: "number-field", title: "숫자 입력", node: <NumberFieldExample /> },
  {
    id: "navigation-menu",
    title: "내비게이션 메뉴",
    node: <NavigationMenuExample />,
  },
  { id: "pagination", title: "페이지네이션", node: <PaginationExample /> },
  { id: "popover", title: "팝오버", node: <PopoverExample /> },
  { id: "progress", title: "진행률", node: <ProgressExample /> },
  {
    id: "questionnaire",
    title: "설문",
    node: <QuestionnaireExample />,
  },
  { id: "radio-group", title: "라디오 그룹", node: <RadioGroupExample /> },
  { id: "resizable", title: "크기 조절", node: <ResizableExample /> },
  { id: "scroll-area", title: "스크롤 영역", node: <ScrollAreaExample /> },
  { id: "select", title: "선택", node: <SelectExample /> },
  { id: "separator", title: "구분선", node: <SeparatorExample /> },
  { id: "sheet", title: "시트", node: <SheetExample /> },
  { id: "sidebar", title: "사이드바", sidebar: true, node: <SidebarExample /> },
  {
    id: "sidebar-icon",
    title: "아이콘 사이드바",
    sidebar: true,
    node: <SidebarIconExample />,
  },
  {
    id: "sidebar-inset",
    title: "인셋 사이드바",
    sidebar: true,
    node: <SidebarInsetExample />,
  },
  {
    id: "sidebar-floating",
    title: "플로팅 사이드바",
    sidebar: true,
    node: <SidebarFloatingExample />,
  },
  { id: "skeleton", title: "스켈레톤", node: <SkeletonExample /> },
  { id: "slider", title: "슬라이더", node: <SliderExample /> },
  { id: "sonner", title: "소너", node: <SonnerExample /> },
  { id: "spinner", title: "스피너", node: <SpinnerExample /> },
  { id: "switch", title: "스위치", node: <SwitchExample /> },
  { id: "table", title: "표", node: <TableExample /> },
  { id: "tabs", title: "탭", node: <TabsExample /> },
  { id: "textarea", title: "텍스트 영역", node: <TextareaExample /> },
  { id: "toast", title: "토스트", node: <ToastExample /> },
  { id: "toggle", title: "토글", node: <ToggleExample /> },
  { id: "toggle-group", title: "토글 그룹", node: <ToggleGroupExample /> },
  { id: "toolbar", title: "툴바", node: <ToolbarExample /> },
  { id: "tooltip", title: "툴팁", node: <TooltipExample /> },
  { id: "trace", title: "트레이스", node: <TraceExample /> },
]

export const componentNav = sections.map(({ id, title }) => ({ id, title }))

export function ComponentCatalog() {
  return (
    <div id="components" className="scroll-mt-4 border-t">
      <div className="flex items-baseline justify-between gap-3 px-4 pt-6 lg:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">Base UI 컴포넌트</h2>
        <p className="text-xs text-muted-foreground">
          {sections.length}개 예제
        </p>
      </div>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-4 border-b bg-muted dark:bg-background"
        >
          <h3 className="px-4 pt-6 pb-1 text-3xl font-semibold tracking-tight lg:px-6">
            {section.title}
          </h3>
          <ExampleBoundary name={section.title}>
            {section.sidebar ? (
              <div className="sidebar-preview mx-4 my-4 lg:mx-6">
                {section.node}
              </div>
            ) : (
              section.node
            )}
          </ExampleBoundary>
        </section>
      ))}
    </div>
  )
}

function DirectionExample() {
  return (
    <ExampleWrapper>
      <Example title="왼쪽에서 오른쪽">
        <DirectionProvider direction="ltr">
          <DirectionReadout />
        </DirectionProvider>
      </Example>
      <Example title="오른쪽에서 왼쪽">
        <DirectionProvider direction="rtl">
          <DirectionReadout />
        </DirectionProvider>
      </Example>
    </ExampleWrapper>
  )
}

function DirectionReadout() {
  const direction = useDirection()

  return (
    <p className="w-full text-start text-sm">
      방향은 <span className="font-medium">{String(direction)}</span>입니다.
      이 문장은 현재 쓰기 방향을 따릅니다.
    </p>
  )
}

class ExampleBoundary extends React.Component<
  { name: string; children: React.ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-4 my-4 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm lg:mx-6">
          {this.props.name} 표시에 실패했습니다: {this.state.error.message}
        </div>
      )
    }

    return this.props.children
  }
}
