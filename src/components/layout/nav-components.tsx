"use client"

import * as React from "react"

import { componentNav } from "@/publish/catalog/component-nav"
import { useActiveSection } from "@/hooks/use-active-section"
import { useAppPath } from "@/hooks/use-app-path"
import {
  matchesMenuQuery,
  useSidebarMenuSearch,
} from "@/components/layout/sidebar-menu-search"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import {
  AppWindowIcon,
  ArrowLeftRightIcon,
  BadgeIcon,
  BellIcon,
  BoldIcon,
  BookmarkIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ChartColumnIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsDownUpIcon,
  ChevronsUpDownIcon,
  CircleAlertIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleUserIcon,
  CodeXmlIcon,
  ComponentIcon,
  EllipsisIcon,
  GalleryHorizontalIcon,
  GaugeIcon,
  GitBranchIcon,
  GroupIcon,
  HashIcon,
  InfoIcon,
  KeyboardIcon,
  LayersIcon,
  LayoutGridIcon,
  ListChecksIcon,
  ListIcon,
  LoaderCircleIcon,
  LoaderIcon,
  MenuIcon,
  MessageCircleIcon,
  MessageSquareIcon,
  MessagesSquareIcon,
  MinusIcon,
  NavigationIcon,
  PanelBottomIcon,
  PanelLeftIcon,
  PanelRightIcon,
  PaperclipIcon,
  PointerIcon,
  ProportionsIcon,
  RectangleEllipsisIcon,
  RectangleHorizontalIcon,
  ScalingIcon,
  ScrollIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  SquareCheckIcon,
  SquareDashedIcon,
  SquareIcon,
  SwatchBookIcon,
  TableIcon,
  TablePropertiesIcon,
  TagIcon,
  TerminalIcon,
  TextCursorIcon,
  TextCursorInputIcon,
  TextIcon,
  TimerIcon,
  ToggleLeftIcon,
  ToggleRightIcon,
  TypeIcon,
  ClipboardListIcon,
  TriangleAlertIcon,
  WrenchIcon,
  type LucideIcon,
} from "lucide-react"

const componentIcons: Record<string, LucideIcon> = {
  icons: LayoutGridIcon,
  demo: SwatchBookIcon,
  "component-example": ComponentIcon,
  accordion: ChevronsDownUpIcon,
  alert: CircleAlertIcon,
  "alert-dialog": TriangleAlertIcon,
  "aspect-ratio": ProportionsIcon,
  attachment: PaperclipIcon,
  autocomplete: SearchIcon,
  avatar: CircleUserIcon,
  badge: BadgeIcon,
  breadcrumb: ChevronRightIcon,
  bubble: MessageCircleIcon,
  button: RectangleHorizontalIcon,
  "button-group": GroupIcon,
  calendar: CalendarIcon,
  "data-table": TablePropertiesIcon,
  "date-picker": CalendarDaysIcon,
  countdown: TimerIcon,
  card: SquareIcon,
  carousel: GalleryHorizontalIcon,
  chart: ChartColumnIcon,
  checkbox: SquareCheckIcon,
  "checkbox-group": ListChecksIcon,
  "code-block": CodeXmlIcon,
  collapsible: ChevronsUpDownIcon,
  combobox: ChevronDownIcon,
  command: TerminalIcon,
  "context-menu": MenuIcon,
  dialog: AppWindowIcon,
  direction: ArrowLeftRightIcon,
  drawer: PanelBottomIcon,
  "dropdown-menu": ChevronDownIcon,
  empty: CircleDashedIcon,
  field: TextCursorInputIcon,
  fieldset: LayersIcon,
  form: ClipboardListIcon,
  "hover-card": PointerIcon,
  input: TextCursorIcon,
  "input-group": TextCursorInputIcon,
  "input-otp": RectangleEllipsisIcon,
  item: ListIcon,
  kbd: KeyboardIcon,
  label: TagIcon,
  marker: BookmarkIcon,
  menubar: MenuIcon,
  meter: GaugeIcon,
  message: MessageSquareIcon,
  "message-scroller": MessagesSquareIcon,
  "native-select": ChevronDownIcon,
  "number-field": HashIcon,
  "navigation-menu": NavigationIcon,
  pagination: EllipsisIcon,
  popover: MessageSquareIcon,
  progress: LoaderIcon,
  questionnaire: ListChecksIcon,
  "radio-group": CircleDotIcon,
  resizable: ScalingIcon,
  "scroll-area": ScrollIcon,
  select: ChevronDownIcon,
  separator: MinusIcon,
  sheet: PanelRightIcon,
  sidebar: PanelLeftIcon,
  "sidebar-icon": PanelLeftIcon,
  "sidebar-inset": PanelLeftIcon,
  "sidebar-floating": PanelLeftIcon,
  skeleton: SquareDashedIcon,
  slider: SlidersHorizontalIcon,
  sonner: BellIcon,
  spinner: LoaderCircleIcon,
  switch: ToggleRightIcon,
  table: TableIcon,
  tabs: AppWindowIcon,
  textarea: TextIcon,
  toast: BellIcon,
  toggle: ToggleLeftIcon,
  "toggle-group": BoldIcon,
  toolbar: WrenchIcon,
  tooltip: InfoIcon,
  trace: GitBranchIcon,
  typeset: TypeIcon,
}

export function NavComponents() {
  const activeId = useActiveSection()
  const path = useAppPath()
  const { query } = useSidebarMenuSearch()
  const [open, setOpen] = React.useState(true)
  const searching = query.trim().length > 0
  const groupMatches = matchesMenuQuery("Base UI 컴포넌트", query)
  const items = groupMatches
    ? componentNav
    : componentNav.filter((item) => matchesMenuQuery(item.title, query))

  if (searching && items.length === 0) {
    return null
  }

  return (
    <SidebarGroup>
      <SidebarMenu>
        <Collapsible
          open={searching ? true : open}
          onOpenChange={setOpen}
          className="group/collapsible"
        >
          <SidebarMenuItem>
            <CollapsibleTrigger
              render={<SidebarMenuButton tooltip="Base UI 컴포넌트" />}
            >
              <LayoutGridIcon />
              <span>Base UI 컴포넌트</span>
              <ChevronRightIcon className="ml-auto transition-transform duration-100 group-data-open/collapsible:rotate-90" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {items.map((item) => {
                  const Icon = componentIcons[item.id]
                  return (
                    <SidebarMenuSubItem key={item.id}>
                      <SidebarMenuSubButton
                        href={`/components#${item.id}`}
                        isActive={
                          path === "/components" && activeId === item.id
                        }
                      >
                        {Icon ? <Icon /> : null}
                        <span>{item.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  )
                })}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      </SidebarMenu>
    </SidebarGroup>
  )
}
