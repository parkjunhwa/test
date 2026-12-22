"use client"

import * as React from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { ChevronsUpDownIcon, CheckIcon, SearchIcon } from "lucide-react"

import SidebarFloatingExample from "@/publish/catalog/sidebar-floating-example"
import SidebarIconExample from "@/publish/catalog/sidebar-icon-example"
import SidebarInsetExample from "@/publish/catalog/sidebar-inset-example"

function SidebarPreview({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-semibold tracking-tight">{title}</h4>
      <div className="sidebar-preview">{children}</div>
    </div>
  )
}

export default function SidebarExample() {
  return (
    <>
      <SidebarPreview title="기본">
        <SidebarDefaultExample />
      </SidebarPreview>
      <SidebarPreview title="아이콘">
        <SidebarIconExample />
      </SidebarPreview>
      <SidebarPreview title="인셋">
        <SidebarInsetExample />
      </SidebarPreview>
      <SidebarPreview title="플로팅">
        <SidebarFloatingExample />
      </SidebarPreview>
    </>
  )
}

function SidebarDefaultExample() {
  const data = {
    versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
    navMain: [
      {
        title: "시작하기",
        url: "#",
        items: [
          {
            title: "설치",
            url: "#",
          },
          {
            title: "프로젝트 구조",
            url: "#",
          },
        ],
      },
      {
        title: "애플리케이션 만들기",
        url: "#",
        items: [
          {
            title: "라우팅",
            url: "#",
          },
          {
            title: "데이터 가져오기",
            url: "#",
            isActive: true,
          },
          {
            title: "렌더링",
            url: "#",
          },
          {
            title: "캐시",
            url: "#",
          },
          {
            title: "스타일",
            url: "#",
          },
          {
            title: "최적화 중",
            url: "#",
          },
          {
            title: "설정 중",
            url: "#",
          },
          {
            title: "테스트",
            url: "#",
          },
          {
            title: "인증",
            url: "#",
          },
          {
            title: "배포 중",
            url: "#",
          },
          {
            title: "업그레이드 중",
            url: "#",
          },
          {
            title: "예제",
            url: "#",
          },
        ],
      },
      {
        title: "API 참조",
        url: "#",
        items: [
          {
            title: "컴포넌트",
            url: "#",
          },
          {
            title: "파일 규칙",
            url: "#",
          },
          {
            title: "함수",
            url: "#",
          },
          {
            title: "next.config.js 옵션",
            url: "#",
          },
          {
            title: "명령줄",
            url: "#",
          },
          {
            title: "엣지 런타임",
            url: "#",
          },
        ],
      },
      {
        title: "구조",
        url: "#",
        items: [
          {
            title: "접근성",
            url: "#",
          },
          {
            title: "빠른 새로고침",
            url: "#",
          },
          {
            title: "Next.js 컴파일러",
            url: "#",
          },
          {
            title: "지원 브라우저",
            url: "#",
          },
          {
            title: "Turbopack",
            url: "#",
          },
        ],
      },
    ],
  }

  const [selectedVersion, setSelectedVersion] = React.useState(data.versions[0])

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <SidebarMenuButton
                      size="lg"
                      className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
                    />
                  }
                >
                  <Item className="p-0" size="xs">
                    <ItemContent>
                      <ItemTitle className="text-sm">문서</ItemTitle>
                      <ItemDescription>v{selectedVersion}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <ChevronsUpDownIcon
                      />
                    </ItemActions>
                  </Item>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {data.versions.map((version) => (
                    <DropdownMenuItem
                      key={version}
                      onSelect={() => setSelectedVersion(version)}
                    >
                      v{version}{" "}
                      {version === selectedVersion && (
                        <CheckIcon className="ml-auto" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
          <form>
            <SidebarGroup className="py-0">
              <SidebarGroupContent className="relative">
                <Label htmlFor="search" className="sr-only">
                  검색
                </Label>
                <SidebarInput
                  id="search"
                  placeholder="문서 검색..."
                  className="pl-8"
                />
                <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
              </SidebarGroupContent>
            </SidebarGroup>
          </form>
        </SidebarHeader>
        <SidebarContent>
          {data.navMain.map((item) => (
            <SidebarGroup key={item.title}>
              <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.items.map((subItem) => (
                    <SidebarMenuItem key={subItem.title}>
                      <SidebarMenuButton
                        render={<a href={subItem.url} />}
                        isActive={subItem.isActive}
                      >
                        {subItem.title}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
