"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { HomeIcon, ChartLineIcon, ShoppingBagIcon, ShoppingCartIcon, FileIcon, UserIcon, Settings2Icon, LifeBuoy, Send, ChevronRightIcon } from "lucide-react"

export default function SidebarInsetExample() {
  const data = {
    navMain: [
      {
        title: "대시보드",
        url: "#",
        icon: (
          <HomeIcon
          />
        ),
        isActive: true,
        items: [
          {
            title: "개요",
            url: "#",
          },
          {
            title: "분석",
            url: "#",
          },
        ],
      },
      {
        title: "분석",
        url: "#",
        icon: (
          <ChartLineIcon
          />
        ),
        items: [
          {
            title: "보고서",
            url: "#",
          },
          {
            title: "지표",
            url: "#",
          },
        ],
      },
      {
        title: "주문",
        url: "#",
        icon: (
          <ShoppingBagIcon
          />
        ),
        items: [
          {
            title: "모든 주문",
            url: "#",
          },
          {
            title: "대기",
            url: "#",
          },
          {
            title: "완료됨",
            url: "#",
          },
        ],
      },
      {
        title: "상품",
        url: "#",
        icon: (
          <ShoppingCartIcon
          />
        ),
        items: [
          {
            title: "모든 상품",
            url: "#",
          },
          {
            title: "분류",
            url: "#",
          },
        ],
      },
      {
        title: "청구서",
        url: "#",
        icon: (
          <FileIcon
          />
        ),
      },
      {
        title: "고객",
        url: "#",
        icon: (
          <UserIcon
          />
        ),
      },
      {
        title: "설정",
        url: "#",
        icon: (
          <Settings2Icon
          />
        ),
      },
    ],
    navSecondary: [
      {
        title: "지원",
        url: "#",
        icon: (
          <LifeBuoy
          />
        ),
      },
      {
        title: "의견",
        url: "#",
        icon: (
          <Send
          />
        ),
      },
    ],
  }

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>대시보드</SidebarGroupLabel>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <Collapsible
                  key={item.title}
                  defaultOpen={item.isActive}
                  className="group/collapsible"
                  render={<SidebarMenuItem />}
                >
                  <SidebarMenuButton
                    render={<a href={item.url} />}
                    isActive={item.isActive}
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.items?.length ? (
                    <>
                      <CollapsibleTrigger
                        render={
                          <SidebarMenuAction />
                        }
                      >
                        <ChevronRightIcon className="transition-transform duration-100 group-data-open/collapsible:rotate-90" />
                        <span className="sr-only">전환</span>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                render={<a href={subItem.url} />}
                              >
                                {subItem.title}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </>
                  ) : null}
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                {data.navSecondary.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton render={<a href={item.url} />} size="sm">
                      {item.icon}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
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
