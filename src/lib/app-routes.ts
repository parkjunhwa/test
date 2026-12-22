export const menuPages = [
  { id: "dashboard", path: "/", title: "대시보드" },
  { id: "lifecycle", path: "/lifecycle", title: "라이프사이클" },
  { id: "analytics", path: "/analytics", title: "분석" },
  { id: "projects", path: "/projects", title: "프로젝트" },
  { id: "team", path: "/team", title: "팀" },
  { id: "library", path: "/library", title: "데이터 라이브러리" },
  { id: "reports", path: "/reports", title: "보고서" },
  { id: "assistant", path: "/assistant", title: "문서 도우미" },
  { id: "settings", path: "/settings", title: "설정" },
  { id: "help", path: "/help", title: "도움말" },
  { id: "search", path: "/search", title: "검색" },
] as const

export const componentsPath = "/components"
export const loginPath = "/login"

const menuIds = new Set<string>(menuPages.map((page) => page.id))

export function pageTitle(pathname: string) {
  if (pathname === componentsPath) return "Base UI 컴포넌트"
  if (pathname === loginPath) return "로그인"
  const page = menuPages.find((item) => item.path === pathname)
  if (page) return page.title
  if (pathname === "/dashboard") return "대시보드"
  return "샘플데쉬보드"
}

export function menuPath(id: string) {
  if (id === "dashboard") return "/"
  return `/${id}`
}

const catalogHashAliases: Record<string, string> = {
  "sidebar-icon": "sidebar",
  "sidebar-inset": "sidebar",
  "sidebar-floating": "sidebar",
}

export function normalizeLegacyHash() {
  const hash = window.location.hash.replace("#", "")
  if (!hash || window.location.pathname !== "/") return

  if (menuIds.has(hash)) {
    window.history.replaceState(null, "", menuPath(hash))
    return
  }

  window.history.replaceState(null, "", `${componentsPath}#${hash}`)
}

export function catalogSectionId(hash: string) {
  return catalogHashAliases[hash] ?? hash
}

export function normalizeCatalogHash() {
  if (window.location.pathname !== componentsPath) return

  const hash = window.location.hash.replace("#", "")
  const alias = catalogHashAliases[hash]
  if (!alias) return

  window.history.replaceState(null, "", `${componentsPath}#${alias}`)
}

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  window.history.pushState(
    null,
    "",
    `${url.pathname}${url.search}${url.hash}`
  )
  window.dispatchEvent(new Event("app:navigate"))
}
