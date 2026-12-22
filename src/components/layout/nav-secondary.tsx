import * as React from "react"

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

export function NavSecondary({
  items,
  ...props
}: {
  items: {
    title: string
    url: string
    icon: React.ReactNode
    newTab?: boolean
  }[]
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  const path = useAppPath()
  const { query } = useSidebarMenuSearch()
  const visibleItems = items.filter((item) =>
    matchesMenuQuery(item.title, query)
  )

  if (visibleItems.length === 0) {
    return null
  }

  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {visibleItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                isActive={!item.newTab && path === item.url}
                render={
                  <a
                    href={item.url}
                    target={item.newTab ? "_blank" : undefined}
                    rel={item.newTab ? "noreferrer" : undefined}
                  />
                }
              >
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
