import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

export default function NativeSelectExample() {
  return (
    <ExampleWrapper>
      <NativeSelectBasic />
      <NativeSelectWithGroups />
      <NativeSelectSizes />
      <NativeSelectWithField />
      <NativeSelectDisabled />
      <NativeSelectInvalid />
    </ExampleWrapper>
  )
}

function NativeSelectBasic() {
  return (
    <Example title="기본">
      <NativeSelect>
        <NativeSelectOption value="">과일 선택</NativeSelectOption>
        <NativeSelectOption value="apple">사과</NativeSelectOption>
        <NativeSelectOption value="banana">바나나</NativeSelectOption>
        <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
        <NativeSelectOption value="grapes" disabled>
          포도
        </NativeSelectOption>
        <NativeSelectOption value="pineapple">파인애플</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectWithGroups() {
  return (
    <Example title="그룹 포함">
      <NativeSelect>
        <NativeSelectOption value="">음식 선택</NativeSelectOption>
        <NativeSelectOptGroup label="과일">
          <NativeSelectOption value="apple">사과</NativeSelectOption>
          <NativeSelectOption value="banana">바나나</NativeSelectOption>
          <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="채소">
          <NativeSelectOption value="carrot">당근</NativeSelectOption>
          <NativeSelectOption value="broccoli">브로콜리</NativeSelectOption>
          <NativeSelectOption value="spinach">시금치</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectSizes() {
  return (
    <Example title="크기">
      <div className="flex flex-col gap-4">
        <NativeSelect size="sm">
          <NativeSelectOption value="">과일 선택</NativeSelectOption>
          <NativeSelectOption value="apple">사과</NativeSelectOption>
          <NativeSelectOption value="banana">바나나</NativeSelectOption>
          <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
        </NativeSelect>
        <NativeSelect size="default">
          <NativeSelectOption value="">과일 선택</NativeSelectOption>
          <NativeSelectOption value="apple">사과</NativeSelectOption>
          <NativeSelectOption value="banana">바나나</NativeSelectOption>
          <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
        </NativeSelect>
      </div>
    </Example>
  )
}

function NativeSelectWithField() {
  return (
    <Example title="필드 포함">
      <Field>
        <FieldLabel htmlFor="native-select-country">국가</FieldLabel>
        <NativeSelect id="native-select-country">
          <NativeSelectOption value="">국가 선택</NativeSelectOption>
          <NativeSelectOption value="us">미국</NativeSelectOption>
          <NativeSelectOption value="uk">영국</NativeSelectOption>
          <NativeSelectOption value="ca">캐나다</NativeSelectOption>
          <NativeSelectOption value="au">호주</NativeSelectOption>
        </NativeSelect>
        <FieldDescription>거주 국가를 선택하세요.</FieldDescription>
      </Field>
    </Example>
  )
}

function NativeSelectDisabled() {
  return (
    <Example title="비활성">
      <NativeSelect disabled>
        <NativeSelectOption value="">비활성</NativeSelectOption>
        <NativeSelectOption value="apple">사과</NativeSelectOption>
        <NativeSelectOption value="banana">바나나</NativeSelectOption>
        <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}

function NativeSelectInvalid() {
  return (
    <Example title="잘못됨">
      <NativeSelect aria-invalid="true">
        <NativeSelectOption value="">오류 상태</NativeSelectOption>
        <NativeSelectOption value="apple">사과</NativeSelectOption>
        <NativeSelectOption value="banana">바나나</NativeSelectOption>
        <NativeSelectOption value="blueberry">블루베리</NativeSelectOption>
      </NativeSelect>
    </Example>
  )
}
