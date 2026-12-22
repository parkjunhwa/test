import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { cn } from "cn"

/**
 * 체크박스 그룹. 여러 체크박스의 선택 값을 배열로 관리합니다.
 *
 * - `value` / `defaultValue`: 선택된 값의 배열.
 * - `onValueChange`: 선택이 바뀔 때 호출됩니다. 첫 인자는 값 배열입니다.
 * - `disabled`: 그룹 전체를 비활성화합니다.
 * - `allValues`: 전체 선택 체크박스와 연결할 때 모든 값을 넘깁니다.
 *
 * 각 Checkbox에는 그룹 안의 고유 `value` 또는 `name`을 지정합니다.
 */

function CheckboxGroup({
  className,
  ...props
}: CheckboxGroupPrimitive.Props) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    />
  )
}

export { CheckboxGroup }
