import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { cn } from "cn"

/**
 * 필드셋. 관련 입력을 하나의 그룹으로 묶습니다.
 *
 * Fieldset
 * - `disabled`: 안의 입력을 모두 비활성화합니다.
 * - `className`: 추가 스타일.
 *
 * FieldsetLegend
 * - 그룹 제목입니다. 일반 텍스트를 children으로 넣습니다.
 */

function Fieldset({ className, ...props }: FieldsetPrimitive.Root.Props) {
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl border border-border p-4 data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldsetLegend({
  className,
  ...props
}: FieldsetPrimitive.Legend.Props) {
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      className={cn("px-1 text-sm font-medium", className)}
      {...props}
    />
  )
}

export { Fieldset, FieldsetLegend }
