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
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  return activeId
}
