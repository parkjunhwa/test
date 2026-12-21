import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function LabelExample() {
  return (
    <ExampleWrapper>
      <LabelWithCheckbox />
      <LabelWithInput />
      <LabelDisabled />
      <LabelWithTextarea />
      <LabelRequired />
      <LabelWithHint />
    </ExampleWrapper>
  )
}

function LabelWithCheckbox() {
  return (
    <Example title="체크박스 포함">
      <Field orientation="horizontal">
        <Checkbox id="label-demo-terms" />
        <Label htmlFor="label-demo-terms">약관에 동의합니다</Label>
      </Field>
    </Example>
  )
}

function LabelWithInput() {
  return (
    <Example title="입력 포함">
      <Field>
        <Label htmlFor="label-demo-username">사용자 이름</Label>
        <Input id="label-demo-username" placeholder="사용자 이름" />
      </Field>
    </Example>
  )
}

function LabelDisabled() {
  return (
    <Example title="비활성">
      <Field data-disabled={true}>
        <Label htmlFor="label-demo-disabled">비활성</Label>
        <Input id="label-demo-disabled" placeholder="비활성" disabled />
      </Field>
    </Example>
  )
}

function LabelWithTextarea() {
  return (
    <Example title="텍스트 영역 포함">
      <Field>
        <Label htmlFor="label-demo-message">메시지</Label>
        <Textarea id="label-demo-message" placeholder="메시지" />
      </Field>
    </Example>
  )
}

function LabelRequired() {
  return (
    <Example title="필수">
      <Field>
        <Label htmlFor="label-demo-required">
          이메일 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="label-demo-required"
          type="email"
          required
          placeholder="email@example.com"
        />
      </Field>
    </Example>
  )
}

function LabelWithHint() {
  return (
    <Example title="도움말">
      <Field>
        <Label htmlFor="label-demo-hint">표시 이름</Label>
        <Input id="label-demo-hint" placeholder="관리자" />
        <p className="text-sm text-muted-foreground">
          다른 사용자에게 보이는 이름입니다.
        </p>
      </Field>
    </Example>
  )
}
