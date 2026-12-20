import * as React from "react"

export function useActiveSection() {
  const [activeId, setActiveId] = React.useState(() =>
    window.location.hash.replace("#", "")
  )

  React.useEffect(() => {
    const sync = () => {
      setActiveId(window.location.hash.replace("#", ""))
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
