import { cn } from "cn"

/**
 * 스켈레톤. 내용이 오기 전 자리 표시입니다.
 *
 * - `className`으로 너비와 높이를 지정합니다. 예: `h-4 w-32`.
 * - 일반 div 속성을 받습니다.
 */

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
