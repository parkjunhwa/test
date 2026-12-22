"use client"

import { Button } from "@/components/ui/button"
import { useAppPath } from "@/hooks/use-app-path"
import {
  matchesMenuQuery,
  useSidebarMenuSearch,
} from "@/components/layout/sidebar-menu-search"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { CirclePlusIcon, MailIcon } from "lucide-react"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
  }[]
}) {
  const path = useAppPath()
  const { query } = useSidebarMenuSearch()
  const showQuickCreate =
    matchesMenuQuery("바로 만들기", query) ||
    matchesMenuQuery("받은편지함", query)
  const visibleItems = items.filter((item) =>
    matchesMenuQuery(item.title, query)
  )

  if (!showQuickCreate && visibleItems.length === 0) {
    return null
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        {showQuickCreate ? (
          <SidebarMenu>
            <SidebarMenuItem className="flex items-center gap-2">
              <SidebarMenuButton
                tooltip="바로 만들기"
                className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
              >
                <CirclePlusIcon />
                <span>바로 만들기</span>
              </SidebarMenuButton>
              <Button
                size="icon"
                className="size-8 group-data-[collapsible=icon]:opacity-0"
                variant="outline"
              >
                <MailIcon />
                <span className="sr-only">받은편지함</span>
              </Button>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : null}
        {visibleItems.length > 0 ? (
          <SidebarMenu>
            {visibleItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={path === item.url}
                  render={<a href={item.url} />}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        ) : null}
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
