import { cn } from "cn"
import * as ResizablePrimitive from "react-resizable-panels"

/**
 * 크기 조절. 패널 사이 경계를 끌어 너비나 높이를 바꿉니다.
 *
 * ResizablePanelGroup
 * - `orientation`: `horizontal` 또는 `vertical`.
 * - `onLayoutChange`: 드래그 중 레이아웃이 바뀔 때 호출됩니다.
 * - `onLayoutChanged`: 크기 조절이 끝났을 때 호출됩니다.
 *
 * ResizablePanel
 * - `defaultSize`: 처음 크기. 숫자는 픽셀, 단위 없는 문자열은 퍼센트입니다. 예: `50`, `"50"`.
 * - `minSize` / `maxSize`: 최소·최대 크기. 단위 규칙은 `defaultSize`와 같습니다.
 * - `collapsible`: 접을 수 있게 합니다.
 *
 * ResizableHandle
 * - `withHandle`: 가운데 손잡이를 보여 줍니다.
 * - `disabled`: 끌기를 막습니다.
 */

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full aria-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "relative flex w-px items-center justify-center bg-border ring-offset-background after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border" />
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
