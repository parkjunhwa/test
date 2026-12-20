import * as React from "react"

import { normalizeLegacyHash } from "@/lib/app-routes"

export function useAppPath() {
  const [path, setPath] = React.useState(() => window.location.pathname)

  React.useEffect(() => {
    normalizeLegacyHash()
    setPath(window.location.pathname)

    const sync = () => setPath(window.location.pathname)
    window.addEventListener("popstate", sync)
    window.addEventListener("app:navigate", sync)
    return () => {
      window.removeEventListener("popstate", sync)
      window.removeEventListener("app:navigate", sync)
    }
  }, [])

  return path
}
