import * as React from "react"

import { DirectionProvider, useDirection } from "@/components/ui/direction"
import { Example, ExampleWrapper } from "@/publish/catalog/example"
import {
  componentNav,
  sidebarSectionIds,
} from "@/publish/catalog/component-nav"

const IconGallery = React.lazy(() => import("@/publish/catalog/icon-gallery"))
const Demo = React.lazy(() =>
  import("@/publish/catalog/demo").then((mod) => ({ default: mod.Demo }))
)
const ComponentExample = React.lazy(() =>
  import("@/publish/catalog/component-example").then((mod) => ({
    default: mod.ComponentExample,
  }))
)
const AccordionExample = React.lazy(
  () => import("@/publish/catalog/accordion-example")
)
const AlertExample = React.lazy(() => import("@/publish/catalog/alert-example"))
const AlertDialogExample = React.lazy(
  () => import("@/publish/catalog/alert-dialog-example")
)
const AspectRatioExample = React.lazy(
  () => import("@/publish/catalog/aspect-ratio-example")
)
const AttachmentExample = React.lazy(
  () => import("@/publish/catalog/attachment-example")
)
const AutocompleteExample = React.lazy(
  () => import("@/publish/catalog/autocomplete-example")
)
const AvatarExample = React.lazy(
  () => import("@/publish/catalog/avatar-example")
)
const BadgeExample = React.lazy(() => import("@/publish/catalog/badge-example"))
const BreadcrumbExample = React.lazy(
  () => import("@/publish/catalog/breadcrumb-example")
)
const BubbleExample = React.lazy(
  () => import("@/publish/catalog/bubble-example")
)
const ButtonGroupExample = React.lazy(
  () => import("@/publish/catalog/button-group-example")
)
const ButtonExample = React.lazy(
  () => import("@/publish/catalog/button-example")
)
const CalendarExample = React.lazy(
  () => import("@/publish/catalog/calendar-example")
)
const CardExample = React.lazy(() => import("@/publish/catalog/card-example"))
const CarouselExample = React.lazy(
  () => import("@/publish/catalog/carousel-example")
)
const ChartExample = React.lazy(() => import("@/publish/catalog/chart-example"))
const CheckboxExample = React.lazy(
  () => import("@/publish/catalog/checkbox-example")
)
const CheckboxGroupExample = React.lazy(
  () => import("@/publish/catalog/checkbox-group-example")
)
const CodeBlockExample = React.lazy(
  () => import("@/publish/catalog/code-block-example")
)
const CollapsibleExample = React.lazy(
  () => import("@/publish/catalog/collapsible-example")
)
const ComboboxExample = React.lazy(
  () => import("@/publish/catalog/combobox-example")
)
const CommandExample = React.lazy(
  () => import("@/publish/catalog/command-example")
)
const ContextMenuExample = React.lazy(
  () => import("@/publish/catalog/context-menu-example")
)
const DataTableExample = React.lazy(
  () => import("@/publish/catalog/data-table-example")
)
const DatePickerExample = React.lazy(
  () => import("@/publish/catalog/date-picker-example")
)
const CountdownExample = React.lazy(
  () => import("@/publish/catalog/countdown-example")
)
const DialogExample = React.lazy(
  () => import("@/publish/catalog/dialog-example")
)
const DrawerExample = React.lazy(
  () => import("@/publish/catalog/drawer-example")
)
const DropdownMenuExample = React.lazy(
  () => import("@/publish/catalog/dropdown-menu-example")
)
const EmptyExample = React.lazy(() => import("@/publish/catalog/empty-example"))
const FieldExample = React.lazy(() => import("@/publish/catalog/field-example"))
const FieldsetExample = React.lazy(
  () => import("@/publish/catalog/fieldset-example")
)
const FormExample = React.lazy(() => import("@/publish/catalog/form-example"))
const HoverCardExample = React.lazy(
  () => import("@/publish/catalog/hover-card-example")
)
const InputGroupExample = React.lazy(
  () => import("@/publish/catalog/input-group-example")
)
const InputOtpExample = React.lazy(
  () => import("@/publish/catalog/input-otp-example")
)
const InputExample = React.lazy(() => import("@/publish/catalog/input-example"))
const ItemExample = React.lazy(() => import("@/publish/catalog/item-example"))
const KbdExample = React.lazy(() => import("@/publish/catalog/kbd-example"))
const LabelExample = React.lazy(() => import("@/publish/catalog/label-example"))
const MarkerExample = React.lazy(
  () => import("@/publish/catalog/marker-example")
)
const MenubarExample = React.lazy(
  () => import("@/publish/catalog/menubar-example")
)
const MeterExample = React.lazy(() => import("@/publish/catalog/meter-example"))
const MessageExample = React.lazy(
  () => import("@/publish/catalog/message-example")
)
const MessageScrollerExample = React.lazy(
  () => import("@/publish/catalog/message-scroller-example")
)
const NativeSelectExample = React.lazy(
  () => import("@/publish/catalog/native-select-example")
)
const NumberFieldExample = React.lazy(
  () => import("@/publish/catalog/number-field-example")
)
const NavigationMenuExample = React.lazy(
  () => import("@/publish/catalog/navigation-menu-example")
)
const PaginationExample = React.lazy(
  () => import("@/publish/catalog/pagination-example")
)
const PopoverExample = React.lazy(
  () => import("@/publish/catalog/popover-example")
)
const ProgressExample = React.lazy(
  () => import("@/publish/catalog/progress-example")
)
const QuestionnaireExample = React.lazy(
  () => import("@/publish/catalog/questionnaire-example")
)
const RadioGroupExample = React.lazy(
  () => import("@/publish/catalog/radio-group-example")
)
const ResizableExample = React.lazy(
  () => import("@/publish/catalog/resizable-example")
)
const ScrollAreaExample = React.lazy(
  () => import("@/publish/catalog/scroll-area-example")
)
const SelectExample = React.lazy(
  () => import("@/publish/catalog/select-example")
)
const SeparatorExample = React.lazy(
  () => import("@/publish/catalog/separator-example")
)
const SheetExample = React.lazy(() => import("@/publish/catalog/sheet-example"))
const SidebarFloatingExample = React.lazy(
  () => import("@/publish/catalog/sidebar-floating-example")
)
const SidebarIconExample = React.lazy(
  () => import("@/publish/catalog/sidebar-icon-example")
)
const SidebarInsetExample = React.lazy(
  () => import("@/publish/catalog/sidebar-inset-example")
)
const SidebarExample = React.lazy(
  () => import("@/publish/catalog/sidebar-example")
)
const SkeletonExample = React.lazy(
  () => import("@/publish/catalog/skeleton-example")
)
const SliderExample = React.lazy(
  () => import("@/publish/catalog/slider-example")
)
const SonnerExample = React.lazy(
  () => import("@/publish/catalog/sonner-example")
)
const SpinnerExample = React.lazy(
  () => import("@/publish/catalog/spinner-example")
)
const SwitchExample = React.lazy(
  () => import("@/publish/catalog/switch-example")
)
const TableExample = React.lazy(() => import("@/publish/catalog/table-example"))
const TabsExample = React.lazy(() => import("@/publish/catalog/tabs-example"))
const TextareaExample = React.lazy(
  () => import("@/publish/catalog/textarea-example")
)
const ToastExample = React.lazy(() => import("@/publish/catalog/toast-example"))
const ToggleGroupExample = React.lazy(
  () => import("@/publish/catalog/toggle-group-example")
)
const ToggleExample = React.lazy(
  () => import("@/publish/catalog/toggle-example")
)
const ToolbarExample = React.lazy(
  () => import("@/publish/catalog/toolbar-example")
)
const TooltipExample = React.lazy(
  () => import("@/publish/catalog/tooltip-example")
)
const TraceExample = React.lazy(() => import("@/publish/catalog/trace-example"))
const TypesetExample = React.lazy(
  () => import("@/publish/catalog/typeset-example")
)

const sectionViews: Record<string, React.ReactNode> = {
  icons: <IconGallery />,
  demo: <Demo />,
  "component-example": <ComponentExample />,
  accordion: <AccordionExample />,
  alert: <AlertExample />,
  "alert-dialog": <AlertDialogExample />,
  "aspect-ratio": <AspectRatioExample />,
  attachment: <AttachmentExample />,
  autocomplete: <AutocompleteExample />,
  avatar: <AvatarExample />,
  badge: <BadgeExample />,
  breadcrumb: <BreadcrumbExample />,
  bubble: <BubbleExample />,
  button: <ButtonExample />,
  "button-group": <ButtonGroupExample />,
  calendar: <CalendarExample />,
  "data-table": <DataTableExample />,
  "date-picker": <DatePickerExample />,
  countdown: <CountdownExample />,
  card: <CardExample />,
  carousel: <CarouselExample />,
  chart: <ChartExample />,
  checkbox: <CheckboxExample />,
  "checkbox-group": <CheckboxGroupExample />,
  "code-block": <CodeBlockExample />,
  collapsible: <CollapsibleExample />,
  combobox: <ComboboxExample />,
  command: <CommandExample />,
  "context-menu": <ContextMenuExample />,
  dialog: <DialogExample />,
  direction: <DirectionExample />,
  drawer: <DrawerExample />,
  "dropdown-menu": <DropdownMenuExample />,
  empty: <EmptyExample />,
  field: <FieldExample />,
  fieldset: <FieldsetExample />,
  form: <FormExample />,
  "hover-card": <HoverCardExample />,
  input: <InputExample />,
  "input-group": <InputGroupExample />,
  "input-otp": <InputOtpExample />,
  item: <ItemExample />,
  kbd: <KbdExample />,
  label: <LabelExample />,
  marker: <MarkerExample />,
  menubar: <MenubarExample />,
  meter: <MeterExample />,
  message: <MessageExample />,
  "message-scroller": <MessageScrollerExample />,
  "native-select": <NativeSelectExample />,
  "number-field": <NumberFieldExample />,
  "navigation-menu": <NavigationMenuExample />,
  pagination: <PaginationExample />,
  popover: <PopoverExample />,
  progress: <ProgressExample />,
  questionnaire: <QuestionnaireExample />,
  "radio-group": <RadioGroupExample />,
  resizable: <ResizableExample />,
  "scroll-area": <ScrollAreaExample />,
  select: <SelectExample />,
  separator: <SeparatorExample />,
  sheet: <SheetExample />,
  sidebar: <SidebarExample />,
  "sidebar-icon": <SidebarIconExample />,
  "sidebar-inset": <SidebarInsetExample />,
  "sidebar-floating": <SidebarFloatingExample />,
  skeleton: <SkeletonExample />,
  slider: <SliderExample />,
  sonner: <SonnerExample />,
  spinner: <SpinnerExample />,
  switch: <SwitchExample />,
  table: <TableExample />,
  tabs: <TabsExample />,
  textarea: <TextareaExample />,
  toast: <ToastExample />,
  toggle: <ToggleExample />,
  "toggle-group": <ToggleGroupExample />,
  toolbar: <ToolbarExample />,
  tooltip: <TooltipExample />,
  trace: <TraceExample />,
  typeset: <TypesetExample />,
}

export { componentNav }

export function ComponentCatalog() {
  return (
    <div id="components" className="scroll-mt-4 border-t">
      <div className="flex items-baseline justify-between gap-3 px-4 pt-6 lg:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">
          Base UI 컴포넌트
        </h2>
        <p className="text-xs text-muted-foreground">
          {componentNav.length}개 예제
        </p>
      </div>
      {componentNav.map((section) => (
        <CatalogSection
          key={section.id}
          id={section.id}
          title={section.title}
          sidebar={sidebarSectionIds.has(section.id)}
        >
          {sectionViews[section.id]}
        </CatalogSection>
      ))}
    </div>
  )
}

function CatalogSection({
  id,
  title,
  sidebar,
  children,
}: {
  id: string
  title: string
  sidebar?: boolean
  children: React.ReactNode
}) {
  const ref = React.useRef<HTMLElement>(null)
  const [visible, setVisible] = React.useState(
    () => window.location.hash.replace("#", "") === id
  )

  React.useEffect(() => {
    if (visible) return

    const node = ref.current
    if (!node) return

    const showIfTargeted = () => {
      if (window.location.hash.replace("#", "") === id) {
        setVisible(true)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
        }
      },
      { rootMargin: "1200px 0px" }
    )

    observer.observe(node)
    window.addEventListener("hashchange", showIfTargeted)
    window.addEventListener("app:navigate", showIfTargeted)
    window.addEventListener("popstate", showIfTargeted)

    return () => {
      observer.disconnect()
      window.removeEventListener("hashchange", showIfTargeted)
      window.removeEventListener("app:navigate", showIfTargeted)
      window.removeEventListener("popstate", showIfTargeted)
    }
  }, [id, visible])

  React.useEffect(() => {
    const node = ref.current
    if (!node) return

    let userMoved = false
    let observer: ResizeObserver | null = null
    let stop = 0

    const markUser = () => {
      userMoved = true
    }
    const scroll = () => {
      if (!userMoved && window.location.hash.replace("#", "") === id) {
        node.scrollIntoView()
      }
    }
    const start = () => {
      if (window.location.hash.replace("#", "") !== id) return
      userMoved = false
      scroll()
      observer?.disconnect()
      observer = new ResizeObserver(scroll)
      observer.observe(node)
      observer.observe(document.documentElement)
      window.clearTimeout(stop)
      stop = window.setTimeout(() => observer?.disconnect(), 5000)
    }

    start()
    window.addEventListener("hashchange", start)
    window.addEventListener("app:navigate", start)
    window.addEventListener("popstate", start)
    window.addEventListener("wheel", markUser, { passive: true })
    window.addEventListener("touchmove", markUser, { passive: true })

    return () => {
      observer?.disconnect()
      window.clearTimeout(stop)
      window.removeEventListener("hashchange", start)
      window.removeEventListener("app:navigate", start)
      window.removeEventListener("popstate", start)
      window.removeEventListener("wheel", markUser)
      window.removeEventListener("touchmove", markUser)
    }
  }, [id, visible])

  return (
    <section
      ref={ref}
      id={id}
      className="scroll-mt-4 border-b bg-muted dark:bg-background"
    >
      <h3 className="px-4 pt-6 pb-1 text-3xl font-semibold tracking-tight lg:px-6">
        {title}
      </h3>
      {visible ? (
        <ExampleBoundary name={title}>
          <React.Suspense fallback={<SectionFallback />}>
            {sidebar ? (
              <div className="sidebar-preview mx-4 my-4 lg:mx-6">
                {children}
              </div>
            ) : (
              children
            )}
          </React.Suspense>
        </ExampleBoundary>
      ) : (
        <SectionFallback />
      )}
    </section>
  )
}

function SectionFallback() {
  return (
    <div className="min-h-96 px-4 py-10 text-sm text-muted-foreground lg:px-6">
      예제를 불러오는 중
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
      <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
        <DirectionProvider direction="rtl">
          <DirectionReadout />
        </DirectionProvider>
      </Example>
    </ExampleWrapper>
  )
}

function DirectionReadout() {
  const direction = useDirection()
  const rtl = direction === "rtl"

  return (
    <p className="w-full text-start text-sm" lang={rtl ? "ar" : "ko"}>
      {rtl ? (
        <>
          الاتجاه <span className="font-medium">{String(direction)}</span>. هذه
          الجملة تتبع اتجاه الكتابة الحالي.
        </>
      ) : (
        <>
          방향은 <span className="font-medium">{String(direction)}</span>입니다.
          이 문장은 현재 쓰기 방향을 따릅니다.
        </>
      )}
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
