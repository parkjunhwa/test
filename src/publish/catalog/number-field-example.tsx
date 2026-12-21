import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
} from "@/components/ui/number-field"

export default function NumberFieldExample() {
  return (
    <ExampleWrapper>
      <NumberFieldBasic />
      <NumberFieldMinMax />
      <NumberFieldStep />
      <NumberFieldCurrency />
      <NumberFieldPercent />
      <NumberFieldScrub />
      <NumberFieldDisabled />
      <NumberFieldReadOnly />
      <NumberFieldControlled />
      <NumberFieldWheel />
    </ExampleWrapper>
  )
}

function NumberFieldControls({ id }: { id?: string }) {
  return (
    <NumberFieldGroup>
      <NumberFieldDecrement />
      <NumberFieldInput id={id} />
      <NumberFieldIncrement />
    </NumberFieldGroup>
  )
}

function NumberFieldBasic() {
  return (
    <Example title="기본">
      <Field>
        <FieldLabel htmlFor="number-basic">수량</FieldLabel>
        <NumberField id="number-basic" defaultValue={1}>
          <NumberFieldControls id="number-basic" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldMinMax() {
  return (
    <Example title="최소/최대">
      <Field>
        <FieldLabel htmlFor="number-minmax">인원</FieldLabel>
        <NumberField id="number-minmax" defaultValue={2} min={1} max={8}>
          <NumberFieldControls id="number-minmax" />
        </NumberField>
        <FieldDescription>1명부터 8명까지 선택할 수 있습니다.</FieldDescription>
      </Field>
    </Example>
  )
}

function NumberFieldStep() {
  return (
    <Example title="간격">
      <Field>
        <FieldLabel htmlFor="number-step">온도</FieldLabel>
        <NumberField id="number-step" defaultValue={20} step={0.5} min={16} max={30}>
          <NumberFieldControls id="number-step" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldCurrency() {
  return (
    <Example title="원화">
      <Field>
        <FieldLabel htmlFor="number-won">금액</FieldLabel>
        <NumberField
          id="number-won"
          defaultValue={128000}
          min={0}
          step={1000}
          locale="ko-KR"
          format={{ style: "currency", currency: "KRW", maximumFractionDigits: 0 }}
        >
          <NumberFieldControls id="number-won" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldPercent() {
  return (
    <Example title="백분율">
      <Field>
        <FieldLabel htmlFor="number-percent">할인율</FieldLabel>
        <NumberField
          id="number-percent"
          defaultValue={0.15}
          min={0}
          max={1}
          step={0.01}
          format={{ style: "percent", maximumFractionDigits: 0 }}
        >
          <NumberFieldControls id="number-percent" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldScrub() {
  const id = React.useId()

  return (
    <Example title="스크럽">
      <NumberField id={id} defaultValue={100}>
        <NumberFieldScrubArea>
          <FieldLabel htmlFor={id}>드래그해서 조절</FieldLabel>
          <NumberFieldScrubAreaCursor />
        </NumberFieldScrubArea>
        <NumberFieldControls id={id} />
      </NumberField>
    </Example>
  )
}

function NumberFieldDisabled() {
  return (
    <Example title="비활성">
      <Field data-disabled={true}>
        <FieldLabel htmlFor="number-disabled">수량</FieldLabel>
        <NumberField id="number-disabled" defaultValue={4} disabled>
          <NumberFieldControls id="number-disabled" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldReadOnly() {
  return (
    <Example title="읽기 전용">
      <Field>
        <FieldLabel htmlFor="number-readonly">재고</FieldLabel>
        <NumberField id="number-readonly" defaultValue={32} readOnly>
          <NumberFieldControls id="number-readonly" />
        </NumberField>
      </Field>
    </Example>
  )
}

function NumberFieldControlled() {
  const [value, setValue] = React.useState<number | null>(3)

  return (
    <Example title="제어">
      <Field>
        <FieldLabel htmlFor="number-controlled">페이지</FieldLabel>
        <NumberField
          id="number-controlled"
          value={value}
          onValueChange={setValue}
          min={1}
          max={20}
        >
          <NumberFieldControls id="number-controlled" />
        </NumberField>
        <FieldDescription>현재 값: {value ?? "없음"}</FieldDescription>
      </Field>
    </Example>
  )
}

function NumberFieldWheel() {
  return (
    <Example title="휠 스크럽">
      <Field>
        <FieldLabel htmlFor="number-wheel">확대</FieldLabel>
        <NumberField
          id="number-wheel"
          defaultValue={100}
          min={50}
          max={200}
          step={10}
          allowWheelScrub
        >
          <NumberFieldControls id="number-wheel" />
        </NumberField>
        <FieldDescription>
          입력에 포커스를 둔 뒤 마우스 휠로 값을 바꿀 수 있습니다.
        </FieldDescription>
      </Field>
    </Example>
  )
}
