import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

/**
 * 스피너. 불러오는 중임을 보여 줍니다.
 *
 * - `className`으로 크기를 바꿉니다. 예: `size-6`.
 * - 기본 `aria-label`은 "불러오는 중"입니다.
 * - SVG 속성을 받습니다.
 */

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="불러오는 중" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
