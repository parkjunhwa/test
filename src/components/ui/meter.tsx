import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

/**
 * 미터. 저장 공간처럼 범위 안의 현재 값을 보여 줍니다.
 *
 * Meter
 * - `value`: 현재 값. 필수입니다.
 * - `min` / `max`: 범위. 기본값은 보통 0과 100입니다.
 * - `low` / `high` / `optimum`: 낮음·높음·최적 구간. 색을 나눌 때 씁니다.
 *
 * MeterLabel / MeterValue / MeterTrack / MeterIndicator
 * - 이름, 숫자, 막대 트랙, 채워진 막대입니다.
 */

function Meter({ className, children, ...props }: MeterPrimitive.Root.Props) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    >
      {children}
    </MeterPrimitive.Root>
  )
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

function MeterTrack({ className, ...props }: MeterPrimitive.Track.Props) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    />
  )
}

function MeterIndicator({
  className,
  ...props
}: MeterPrimitive.Indicator.Props) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      className={cn("h-full bg-primary transition-all", className)}
      {...props}
    />
  )
}

export { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator }
