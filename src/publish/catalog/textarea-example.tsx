import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaExample() {
  return (
    <ExampleWrapper>
      <TextareaBasic />
      <TextareaInvalid />
      <TextareaWithLabel />
      <TextareaWithDescription />
      <TextareaDisabled />
    </ExampleWrapper>
  )
}

function TextareaBasic() {
  return (
    <Example title="기본">
      <Textarea placeholder="여기에 메시지를 입력하세요." />
    </Example>
  )
}

function TextareaInvalid() {
  return (
    <Example title="잘못됨">
      <Textarea placeholder="여기에 메시지를 입력하세요." aria-invalid="true" />
    </Example>
  )
}

function TextareaWithLabel() {
  return (
    <Example title="레이블 포함">
      <Field>
        <FieldLabel htmlFor="textarea-demo-message">메시지</FieldLabel>
        <Textarea
          id="textarea-demo-message"
          placeholder="여기에 메시지를 입력하세요."
          rows={6}
        />
      </Field>
    </Example>
  )
}

function TextareaWithDescription() {
  return (
    <Example title="설명 포함">
      <Field>
        <FieldLabel htmlFor="textarea-demo-message-2">메시지</FieldLabel>
        <Textarea
          id="textarea-demo-message-2"
          placeholder="여기에 메시지를 입력하세요."
          rows={6}
        />
        <FieldDescription>
          메시지를 입력하고 Enter로 보내세요.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function TextareaDisabled() {
  return (
    <Example title="비활성">
      <Field>
        <FieldLabel htmlFor="textarea-demo-disabled">메시지</FieldLabel>
        <Textarea
          id="textarea-demo-disabled"
          placeholder="여기에 메시지를 입력하세요."
          disabled
        />
      </Field>
    </Example>
  )
}
