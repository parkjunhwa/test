"use client"

import * as React from "react"

import { NavComponents } from "@/components/layout/nav-components"
import { NavDocuments } from "@/components/layout/nav-documents"
import { NavMain } from "@/components/layout/nav-main"
import { NavSecondary } from "@/components/layout/nav-secondary"
import { NavUser } from "@/components/layout/nav-user"
import {
  matchesMenuQuery,
  SidebarMenuSearch,
  SidebarMenuSearchEmpty,
  SidebarMenuSearchProvider,
  useSidebarMenuSearch,
} from "@/components/layout/sidebar-menu-search"
import { componentNav } from "@/publish/catalog/component-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboardIcon,
  ListIcon,
  ChartBarIcon,
  FolderIcon,
  UsersIcon,
  CameraIcon,
  FileTextIcon,
  Settings2Icon,
  CircleHelpIcon,
  SearchIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  CommandIcon,
  BookOpenIcon,
} from "lucide-react"

const data = {
  user: {
    name: "박준화",
    email: "admin@comeprima.co.kr",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "대시보드",
      url: "/",
      icon: <LayoutDashboardIcon />,
    },
    {
      title: "라이프사이클",
      url: "/lifecycle",
      icon: <ListIcon />,
    },
    {
      title: "분석",
      url: "/analytics",
      icon: <ChartBarIcon />,
    },
    {
      title: "프로젝트",
      url: "/projects",
      icon: <FolderIcon />,
    },
    {
      title: "팀",
      url: "/team",
      icon: <UsersIcon />,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: <CameraIcon />,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: <FileTextIcon />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: <FileTextIcon />,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "설정",
      url: "/settings",
      icon: <Settings2Icon />,
    },
    {
      title: "도움말",
      url: "/help",
      icon: <CircleHelpIcon />,
    },
    {
      title: "검색",
      url: "/search",
      icon: <SearchIcon />,
    },
    {
      title: "README",
      url: "/readme.html",
      newTab: true,
      icon: <BookOpenIcon />,
    },
  ],
  documents: [
    {
      name: "데이터 라이브러리",
      url: "/library",
      icon: <DatabaseIcon />,
    },
    {
      name: "보고서",
      url: "/reports",
      icon: <FileChartColumnIcon />,
    },
    {
      name: "문서 도우미",
      url: "/assistant",
      icon: <FileIcon />,
    },
  ],
}
function sidebarMenuTitles() {
  return [
    "바로 만들기",
    "받은편지함",
    ...data.navMain.map((item) => item.title),
    "Base UI 컴포넌트",
    ...componentNav.map((item) => item.title),
    "문서",
    ...data.documents.map((item) => item.name),
    "더보기",
    ...data.navSecondary.map((item) => item.title),
  ]
}

function SidebarMenus() {
  const { query } = useSidebarMenuSearch()
  const searching = query.trim().length > 0
  const hasResults = sidebarMenuTitles().some((title) =>
    matchesMenuQuery(title, query)
  )

  return (
    <>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavComponents />
        <NavDocuments items={data.documents} />
        <SidebarMenuSearchEmpty show={searching && !hasResults} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </>
  )
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarMenuSearchProvider>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="data-[slot=sidebar-menu-button]:p-1.5!"
                render={<a href="/" />}
              >
                <CommandIcon className="size-5!" />
                <span className="text-base font-semibold">샘플데쉬보드</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarMenuSearch />
        </SidebarHeader>
        <SidebarMenus />
      </SidebarMenuSearchProvider>
    </Sidebar>
  )
}
