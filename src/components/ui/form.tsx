import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Form as FormPrimitive } from "@base-ui/react/form"
import { cn } from "cn"

/**
 * 폼. Base UI Form과 Field로 검증과 제출을 다룹니다.
 *
 * Form
 * - `onSubmit`: 제출 핸들러.
 * - `errors`: 서버 오류를 필드 이름별로 넘깁니다.
 *
 * FormField
 * - `name`: 필드 이름. 필수에 가깝습니다.
 * - `disabled`: 필드를 비활성화합니다.
 * - `validate`: 사용자 검증 함수.
 * - `validationMode`: `onSubmit` | `onBlur` | `onChange`.
 *
 * FormFieldLabel / FormFieldControl / FormFieldDescription / FormFieldError
 * - 레이블, 입력, 설명, 오류 메시지입니다. Control은 실제 입력 요소를 감쌉니다.
 */

function Form({ className, ...props }: FormPrimitive.Props) {
  return (
    <FormPrimitive
      data-slot="form"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

function FormField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="form-field"
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

function FormFieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="form-field-label"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function FormFieldControl({
  className,
  ...props
}: FieldPrimitive.Control.Props) {
  return (
    <FieldPrimitive.Control
      data-slot="form-field-control"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function FormFieldDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="form-field-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function FormFieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="form-field-error"
      className={cn("text-sm text-destructive", className)}
      {...props}
    />
  )
}

export {
  Form,
  FormField,
  FormFieldLabel,
  FormFieldControl,
  FormFieldDescription,
  FormFieldError,
}
