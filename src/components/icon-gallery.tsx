import * as React from "react"
import { DynamicIcon, type IconName } from "lucide-react/dynamic"

import { iconCodes } from "@/lib/icon-codes"
import { Input } from "@/components/ui/input"

function componentName(code: string) {
  return (
    code
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("") + "Icon"
  )
}

export default function IconGallery() {
  const [query, setQuery] = React.useState("")
  const [tip, setTip] = React.useState<{
    name: string
    x: number
    y: number
  } | null>(null)
  const normalized = query.trim().toLowerCase()
  const visible = normalized
    ? iconCodes.filter(
        (code) =>
          code.includes(normalized) ||
          componentName(code).toLowerCase().includes(normalized)
      )
    : iconCodes

  React.useEffect(() => {
    if (!tip) {
      return
    }

    const hide = () => setTip(null)
    window.addEventListener("scroll", hide, true)
    return () => window.removeEventListener("scroll", hide, true)
  }, [tip])

  return (
    <div className="flex flex-col gap-3 px-4 py-4 lg:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {visible.length.toLocaleString("ko-KR")}개
        </p>
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="아이콘 이름 검색"
          aria-label="아이콘 이름 검색"
          className="sm:max-w-64"
        />
      </div>
      {visible.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          해당하는 아이콘이 없습니다
        </p>
      ) : (
        <div className="flex flex-wrap gap-0.5">
          {visible.map((code) => (
            <IconButton
              key={code}
              code={code}
              onShow={(name, target) => {
                const rect = target.getBoundingClientRect()
                setTip({
                  name,
                  x: rect.left + rect.width / 2,
                  y: rect.top,
                })
              }}
              onHide={() => setTip(null)}
            />
          ))}
        </div>
      )}
      {tip ? (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+6px)] rounded-md bg-foreground px-2 py-1 font-mono text-xs whitespace-nowrap text-background"
          style={{ left: tip.x, top: tip.y }}
        >
          {tip.name}
        </div>
      ) : null}
    </div>
  )
}

function IconButton({
  code,
  onShow,
  onHide,
}: {
  code: string
  onShow: (name: string, target: HTMLButtonElement) => void
  onHide: () => void
}) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const [shown, setShown] = React.useState(false)
  const name = componentName(code)

  React.useEffect(() => {
    const node = ref.current
    if (!node) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: "160px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      aria-label={name}
      onMouseEnter={(event) => onShow(name, event.currentTarget)}
      onFocus={(event) => onShow(name, event.currentTarget)}
      onMouseLeave={onHide}
      onBlur={onHide}
      onClick={() => {
        void navigator.clipboard.writeText(name)
      }}
      className="inline-flex size-8 items-center justify-center rounded-md text-foreground [content-visibility:auto] [contain-intrinsic-size:2rem] hover:bg-muted"
    >
      {shown ? (
        <DynamicIcon name={code as IconName} className="size-4" />
      ) : null}
    </button>
  )
}
