import { useTheme } from "@/components/layout/theme-provider"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

/**
 * 소너 토스트. 화면 구석에 짧은 알림을 띄웁니다.
 *
 * Toaster
 * - 앱 루트에 한 번 넣습니다.
 * - `position`: `top-left` | `top-center` | `top-right` | `bottom-left` | `bottom-center` | `bottom-right`.
 * - `richColors`: 성공·오류 색을 더 진하게 합니다.
 * - `expand`: 여러 토스트를 펼칩니다.
 * - `duration`: 자동으로 닫히기까지 시간(ms).
 * - `theme`는 앱 테마를 따릅니다.
 *
 * 알림은 `sonner`의 `toast()`, `toast.success()`, `toast.error()`로 띄웁니다.
 */

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
