import * as React from "react"

import { AppSidebar } from "@/components/layout/app-sidebar"
import { SiteHeader } from "@/components/layout/site-header"
import { LoginPage } from "@/publish/pages/login-page"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { useAppPath } from "@/hooks/use-app-path"
import { useSession } from "@/hooks/use-session"
import {
  catalogSectionId,
  componentsPath,
  loginPath,
  navigate,
} from "@/lib/app-routes"

const ComponentCatalog = React.lazy(() =>
  import("@/publish/catalog/component-catalog").then((mod) => ({
    default: mod.ComponentCatalog,
  }))
)
const DashboardPage = React.lazy(() =>
  import("@/publish/pages/dashboard-page").then((mod) => ({
    default: mod.DashboardPage,
  }))
)
const MenuPage = React.lazy(() =>
  import("@/publish/pages/menu-pages").then((mod) => ({
    default: mod.MenuPage,
  }))
)

const menuIds = new Set([
  "lifecycle",
  "analytics",
  "projects",
  "team",
  "library",
  "reports",
  "assistant",
  "settings",
  "help",
  "search",
])

function useClientNavigation() {
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }

      const anchor = (event.target as Element | null)?.closest("a")
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return
      }

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.protocol === "mailto:") return

      event.preventDefault()
      navigate(`${url.pathname}${url.search}${url.hash}`)
    }

    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
}

function scrollToRoute() {
  const hash = catalogSectionId(window.location.hash.replace("#", ""))
  if (hash) {
    const target = document.getElementById(hash)
    if (target) {
      target.scrollIntoView()
      return true
    }
    return false
  }
  window.scrollTo(0, 0)
  return true
}

function useRouteScroll(path: string) {
  React.useEffect(() => {
    let cancelled = false
    let userMoved = false
    let frame = 0
    let stop = 0

    const markUser = () => {
      userMoved = true
    }

    const apply = () => {
      if (cancelled || userMoved) return
      scrollToRoute()
    }

    const start = () => {
      userMoved = false
      apply()
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(apply)
      window.clearTimeout(stop)
      observer.disconnect()
      observer.observe(document.documentElement)
      stop = window.setTimeout(() => observer.disconnect(), 5000)
    }

    const observer = new ResizeObserver(() => apply())

    start()
    window.addEventListener("app:navigate", start)
    window.addEventListener("hashchange", start)
    window.addEventListener("popstate", start)
    window.addEventListener("wheel", markUser, { passive: true })
    window.addEventListener("touchmove", markUser, { passive: true })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(stop)
      observer.disconnect()
      window.removeEventListener("app:navigate", start)
      window.removeEventListener("hashchange", start)
      window.removeEventListener("popstate", start)
      window.removeEventListener("wheel", markUser)
      window.removeEventListener("touchmove", markUser)
    }
  }, [path])
}

function MissingPage() {
  return (
    <section className="flex flex-col gap-2 px-4 py-6 lg:px-6">
      <h2 className="text-lg font-semibold">페이지를 찾을 수 없습니다</h2>
      <p className="text-sm text-muted-foreground">
        왼쪽 메뉴에서 페이지를 다시 선택해 주세요.
      </p>
    </section>
  )
}

function PageFallback() {
  return (
    <p className="px-4 py-6 text-sm text-muted-foreground lg:px-6">
      화면을 불러오는 중
    </p>
  )
}

function CurrentPage({ path }: { path: string }) {
  let page: React.ReactNode = <MissingPage />

  if (path === "/" || path === "/dashboard") {
    page = <DashboardPage />
  } else if (path === componentsPath) {
    page = <ComponentCatalog />
  } else {
    const id = path.replace(/^\//, "")
    if (menuIds.has(id)) {
      page = <MenuPage id={id} />
    }
  }

  return <React.Suspense fallback={<PageFallback />}>{page}</React.Suspense>
}

export function App() {
  const path = useAppPath()
  const signedIn = useSession()
  useClientNavigation()
  useRouteScroll(path)

  React.useEffect(() => {
    if (!signedIn && path !== loginPath) {
      window.history.replaceState(null, "", loginPath)
      window.dispatchEvent(new Event("app:navigate"))
      return
    }
    if (signedIn && path === loginPath) {
      window.history.replaceState(null, "", "/")
      window.dispatchEvent(new Event("app:navigate"))
    }
  }, [path, signedIn])

  if (!signedIn || path === loginPath) {
    return <LoginPage />
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <CurrentPage path={path} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App
