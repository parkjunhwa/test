import * as React from "react"

import { isSignedIn } from "@/lib/session"

export function useSession() {
  const [signedIn, setSignedIn] = React.useState(() => isSignedIn())

  React.useEffect(() => {
    const sync = () => setSignedIn(isSignedIn())
    window.addEventListener("app:session", sync)
    return () => window.removeEventListener("app:session", sync)
  }, [])

  return signedIn
}
