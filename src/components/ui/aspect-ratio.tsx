import { cn } from "cn"

/**
 * 화면 비율 상자. 자식 요소의 가로세로 비율을 고정합니다.
 *
 * - `ratio`: 가로/세로 비율입니다. 예: `16 / 9`, `1`. 필수입니다.
 * - `className`: 추가 스타일.
 */

function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio }
