export const colorTokenKeys = [
  "--primary",
  "--primary-foreground",
  "--ring",
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--sidebar-primary",
  "--sidebar-primary-foreground",
  "--sidebar-ring",
] as const

type ColorMode = "light" | "dark"
type TokenVars = Record<(typeof colorTokenKeys)[number], string>

export type ColorToken = {
  id: string
  label: string
  swatch: string
  light: TokenVars | null
  dark: TokenVars | null
}

function palette(
  hue: number,
  light: { l: number; c: number; foreground?: string },
  dark: { l: number; c: number; foreground?: string }
): { light: TokenVars; dark: TokenVars } {
  const build = (
    mode: { l: number; c: number; foreground?: string },
    fallbackForeground: string
  ): TokenVars => {
    const color = `oklch(${mode.l} ${mode.c} ${hue})`
    const foreground = mode.foreground ?? fallbackForeground
    const chart = (lightness: number, chroma: number, hueShift = 0) =>
      `oklch(${lightness.toFixed(3)} ${chroma.toFixed(3)} ${hue + hueShift})`

    return {
      "--primary": color,
      "--primary-foreground": foreground,
      "--ring": chart(Math.min(mode.l + 0.06, 0.86), mode.c),
      "--chart-1": chart(Math.min(mode.l + 0.16, 0.88), mode.c + 0.01),
      "--chart-2": chart(Math.min(mode.l + 0.08, 0.82), mode.c, 16),
      "--chart-3": color,
      "--chart-4": chart(Math.max(mode.l - 0.1, 0.38), mode.c * 0.92, -12),
      "--chart-5": chart(Math.max(mode.l - 0.18, 0.32), mode.c * 0.8),
      "--sidebar-primary": color,
      "--sidebar-primary-foreground": foreground,
      "--sidebar-ring": chart(Math.min(mode.l + 0.06, 0.86), mode.c),
    }
  }

  return {
    light: build(light, "oklch(0.985 0 0)"),
    dark: build(dark, `oklch(0.2 0.04 ${hue})`),
  }
}

const blue = palette(262, { l: 0.55, c: 0.24 }, { l: 0.72, c: 0.18 })
const violet = palette(293, { l: 0.54, c: 0.27 }, { l: 0.72, c: 0.2 })
const green = palette(149, { l: 0.6, c: 0.19 }, { l: 0.8, c: 0.19 })
const orange = palette(
  48,
  { l: 0.68, c: 0.2, foreground: "oklch(0.28 0.07 48)" },
  { l: 0.8, c: 0.17, foreground: "oklch(0.28 0.07 48)" }
)
const rose = palette(16, { l: 0.59, c: 0.24 }, { l: 0.74, c: 0.19 })

export const colorTokens: ColorToken[] = [
  {
    id: "neutral",
    label: "뉴트럴",
    swatch: "oklch(0.205 0 0)",
    light: null,
    dark: null,
  },
  { id: "blue", label: "블루", swatch: blue.light["--primary"], ...blue },
  {
    id: "violet",
    label: "바이올렛",
    swatch: violet.light["--primary"],
    ...violet,
  },
  { id: "green", label: "그린", swatch: green.light["--primary"], ...green },
  {
    id: "orange",
    label: "오렌지",
    swatch: orange.light["--primary"],
    ...orange,
  },
  { id: "rose", label: "로즈", swatch: rose.light["--primary"], ...rose },
]

export function tokenVars(token: ColorToken, mode: ColorMode) {
  return mode === "dark" ? token.dark : token.light
}

export function customTokenVars(color: string): TokenVars {
  const foreground = foregroundFor(color)

  return {
    "--primary": color,
    "--primary-foreground": foreground,
    "--ring": color,
    "--chart-1": `color-mix(in oklch, ${color} 75%, white)`,
    "--chart-2": `color-mix(in oklch, ${color} 60%, white)`,
    "--chart-3": color,
    "--chart-4": `color-mix(in oklch, ${color} 75%, black)`,
    "--chart-5": `color-mix(in oklch, ${color} 55%, black)`,
    "--sidebar-primary": color,
    "--sidebar-primary-foreground": foreground,
    "--sidebar-ring": color,
  }
}

function foregroundFor(hex: string) {
  const value = hex.replace("#", "")
  if (value.length !== 6) {
    return "oklch(0.985 0 0)"
  }

  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blueChannel = Number.parseInt(value.slice(4, 6), 16)
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blueChannel) / 255

  return luminance > 0.62 ? "oklch(0.205 0 0)" : "oklch(0.985 0 0)"
}
