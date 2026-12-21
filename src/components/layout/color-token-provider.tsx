import * as React from "react"

import { useTheme } from "@/components/layout/theme-provider"
import {
  colorTokenKeys,
  colorTokens,
  customTokenVars,
  tokenVars,
  type ColorToken,
} from "@/lib/color-tokens"

const TOKEN_KEY = "color-token"
const CUSTOM_COLOR_KEY = "color-token-custom"
const DEFAULT_CUSTOM = "#2563eb"

type ColorTokenState = {
  tokenId: string
  customColor: string
  setTokenId: (tokenId: string) => void
  setCustomColor: (color: string) => void
}

const ColorTokenContext = React.createContext<ColorTokenState | undefined>(
  undefined
)

function readStored(key: string, fallback: string) {
  const stored = localStorage.getItem(key)
  return stored && stored.length > 0 ? stored : fallback
}

export function ColorTokenProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()
  const [tokenId, setTokenIdState] = React.useState(() =>
    readStored(TOKEN_KEY, "neutral")
  )
  const [customColor, setCustomColorState] = React.useState(() =>
    readStored(CUSTOM_COLOR_KEY, DEFAULT_CUSTOM)
  )
  const [systemDark, setSystemDark] = React.useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  )

  const setTokenId = React.useCallback((next: string) => {
    localStorage.setItem(TOKEN_KEY, next)
    setTokenIdState(next)
  }, [])

  const setCustomColor = React.useCallback((next: string) => {
    localStorage.setItem(CUSTOM_COLOR_KEY, next)
    localStorage.setItem(TOKEN_KEY, "custom")
    setCustomColorState(next)
    setTokenIdState("custom")
  }, [])

  React.useEffect(() => {
    if (theme !== "system") {
      return
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => setSystemDark(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [theme])

  React.useEffect(() => {
    const mode =
      theme === "dark" || (theme === "system" && systemDark) ? "dark" : "light"
    const root = document.documentElement
    const token = colorTokens.find((item) => item.id === tokenId)
    const vars =
      tokenId === "custom"
        ? customTokenVars(customColor)
        : token
          ? tokenVars(token, mode)
          : null

    for (const key of colorTokenKeys) {
      if (vars?.[key]) {
        root.style.setProperty(key, vars[key])
      } else {
        root.style.removeProperty(key)
      }
    }
  }, [customColor, systemDark, theme, tokenId])

  const value = React.useMemo(
    () => ({
      tokenId,
      customColor,
      setTokenId,
      setCustomColor,
    }),
    [customColor, setCustomColor, setTokenId, tokenId]
  )

  return (
    <ColorTokenContext.Provider value={value}>
      {children}
    </ColorTokenContext.Provider>
  )
}

export function useColorToken() {
  const context = React.useContext(ColorTokenContext)

  if (context === undefined) {
    throw new Error("useColorToken must be used within a ColorTokenProvider")
  }

  return context
}

export function findColorToken(tokenId: string): ColorToken | undefined {
  return colorTokens.find((token) => token.id === tokenId)
}
