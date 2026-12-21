import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset"
import { cn } from "cn"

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
