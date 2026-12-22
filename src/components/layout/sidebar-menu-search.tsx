"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import { Label } from "@/components/ui/label"
import { SidebarInput } from "@/components/ui/sidebar"

type SidebarMenuSearchContextValue = {
  query: string
  setQuery: (query: string) => void
}

const SidebarMenuSearchContext =
  React.createContext<SidebarMenuSearchContextValue | null>(null)

export function matchesMenuQuery(title: string, query: string) {
  const needle = query.trim().toLocaleLowerCase("ko")
  if (!needle) return true
  return title.toLocaleLowerCase("ko").includes(needle)
}

export function SidebarMenuSearchProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [query, setQuery] = React.useState("")
  const value = React.useMemo(() => ({ query, setQuery }), [query])

  return (
    <SidebarMenuSearchContext.Provider value={value}>
      {children}
    </SidebarMenuSearchContext.Provider>
  )
}

export function useSidebarMenuSearch() {
  const context = React.useContext(SidebarMenuSearchContext)
  if (!context) {
    throw new Error(
      "useSidebarMenuSearch must be used within SidebarMenuSearchProvider."
    )
  }
  return context
}

export function SidebarMenuSearch() {
  const { query, setQuery } = useSidebarMenuSearch()

  return (
    <form onSubmit={(event) => event.preventDefault()} className="relative w-full">
      <Label htmlFor="sidebar-menu-search" className="sr-only">
        메뉴 검색
      </Label>
      <SidebarInput
        id="sidebar-menu-search"
        type="search"
        value={query}
        placeholder="메뉴 검색"
        autoComplete="off"
        className="pl-8"
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setQuery("")
          }
        }}
      />
      <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
    </form>
  )
}

export function SidebarMenuSearchEmpty({ show }: { show: boolean }) {
  if (!show) return null

  return (
    <p className="px-4 py-2 text-sm text-muted-foreground">
      검색 결과가 없습니다
    </p>
  )
}
