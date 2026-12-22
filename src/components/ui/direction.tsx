export {
  DirectionProvider,
  useDirection,
} from "@base-ui/react/direction-provider"

/**
 * 방향. 글자 방향을 LTR/RTL로 바꿉니다.
 *
 * DirectionProvider
 * - `direction`: `ltr` 또는 `rtl`. 하위 Base UI 컴포넌트가 이 값을 따릅니다.
 * - RTL 화면에서는 `dir="rtl"`과 함께 쓰는 것이 좋습니다.
 *
 * useDirection
 * - 현재 방향 값을 읽습니다. Provider 안에서 사용합니다.
 */

