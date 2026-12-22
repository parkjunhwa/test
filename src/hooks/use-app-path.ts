import * as React from "react"

import { normalizeCatalogHash, normalizeLegacyHash } from "@/lib/app-routes"

export function useAppPath() {
  const [path, setPath] = React.useState(() => window.location.pathname)

  React.useEffect(() => {
    normalizeLegacyHash()
    normalizeCatalogHash()
    setPath(window.location.pathname)

    const sync = () => {
      normalizeCatalogHash()
      setPath(window.location.pathname)
    }
    window.addEventListener("popstate", sync)
    window.addEventListener("app:navigate", sync)
    window.addEventListener("hashchange", sync)
    return () => {
      window.removeEventListener("popstate", sync)
      window.removeEventListener("app:navigate", sync)
      window.removeEventListener("hashchange", sync)
    }
  }, [])

  return path
}
