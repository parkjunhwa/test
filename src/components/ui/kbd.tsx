import { cn } from "cn"

/**
 * 키보드 키 표시.
 *
 * Kbd
 * - 단축키 한 개를 보여 줍니다. 예: `<Kbd>⌘</Kbd>`.
 * - `className`: 추가 스타일.
 *
 * KbdGroup
 * - 여러 키를 나란히 보여 줍니다. 예: `<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>`.
 */

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
