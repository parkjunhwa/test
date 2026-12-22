import * as React from "react"

import { catalogSectionId } from "@/lib/app-routes"

export function useActiveSection() {
  const [activeId, setActiveId] = React.useState(() =>
    catalogSectionId(window.location.hash.replace("#", ""))
  )

  React.useEffect(() => {
    const sync = () => {
      setActiveId(catalogSectionId(window.location.hash.replace("#", "")))
    }

    window.addEventListener("hashchange", sync)
    window.addEventListener("app:navigate", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("app:navigate", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [])

  return activeId
}
