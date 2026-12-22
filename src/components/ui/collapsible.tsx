"use client"

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

/**
 * 접기. 한 영역을 열고 닫습니다.
 *
 * Collapsible
 * - `open` / `defaultOpen`: 열림 상태. 제어하려면 `open`과 `onOpenChange`를 함께 씁니다.
 * - `onOpenChange`: 열림 상태가 바뀔 때 호출됩니다.
 * - `disabled`: 열고 닫기를 막습니다.
 *
 * CollapsibleTrigger
 * - 열고 닫는 버튼입니다. `render={<Button />}`로 버튼을 지정할 수 있습니다.
 *
 * CollapsibleContent
 * - 펼쳐지는 내용입니다.
 */

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
