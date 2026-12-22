"use client"

import * as React from "react"
import { cn } from "cn"

/**
 * 레이블. 입력과 연결되는 이름표입니다.
 *
 * - `htmlFor`: 연결할 입력의 `id`.
 * - `className`: 추가 스타일.
 * - 비활성 입력 옆에 두면 흐리게 보입니다. `peer-disabled` 스타일이 적용됩니다.
 */

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
