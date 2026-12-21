import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export default function FieldsetExample() {
  return (
    <ExampleWrapper>
      <FieldsetBasic />
      <FieldsetBilling />
      <FieldsetDisabled />
      <FieldsetWithCheckboxes />
      <FieldsetWithRadios />
      <FieldsetNested />
      <FieldsetShipping />
    </ExampleWrapper>
  )
}

function FieldsetBasic() {
  return (
    <Example title="기본">
      <Fieldset>
        <FieldsetLegend>계정</FieldsetLegend>
        <Field>
          <FieldLabel htmlFor="fieldset-name">이름</FieldLabel>
          <Input id="fieldset-name" placeholder="이름" />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldset-email">이메일</FieldLabel>
          <Input id="fieldset-email" type="email" placeholder="email@example.com" />
        </Field>
      </Fieldset>
    </Example>
  )
}

function FieldsetBilling() {
  return (
    <Example title="청구 정보">
      <Fieldset>
        <FieldsetLegend>청구 정보</FieldsetLegend>
        <Field>
          <FieldLabel htmlFor="fieldset-company">회사</FieldLabel>
          <Input id="fieldset-company" placeholder="회사 이름" />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldset-tax">사업자번호</FieldLabel>
          <Input id="fieldset-tax" placeholder="000-00-00000" />
        </Field>
      </Fieldset>
    </Example>
  )
}

function FieldsetDisabled() {
  return (
    <Example title="비활성">
      <Fieldset disabled>
        <FieldsetLegend>잠긴 설정</FieldsetLegend>
        <Field>
          <FieldLabel htmlFor="fieldset-locked">조직 이름</FieldLabel>
          <Input id="fieldset-locked" defaultValue="샘플데쉬보드" />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldset-locked-note">메모</FieldLabel>
          <Textarea id="fieldset-locked-note" defaultValue="관리자만 수정할 수 있습니다." />
        </Field>
      </Fieldset>
    </Example>
  )
}

function FieldsetWithCheckboxes() {
  return (
    <Example title="체크박스 그룹">
      <Fieldset>
        <FieldsetLegend>알림</FieldsetLegend>
        <CheckboxGroup defaultValue={["mail"]}>
          <Label className="font-normal">
            <Checkbox value="mail" />
            이메일
          </Label>
          <Label className="font-normal">
            <Checkbox value="sms" />
            문자
          </Label>
          <Label className="font-normal">
            <Checkbox value="push" />
            푸시
          </Label>
        </CheckboxGroup>
      </Fieldset>
    </Example>
  )
}

function FieldsetWithRadios() {
  return (
    <Example title="라디오 그룹">
      <Fieldset>
        <FieldsetLegend>배송 방법</FieldsetLegend>
        <RadioGroup defaultValue="standard">
          <Label className="font-normal">
            <RadioGroupItem value="standard" />
            일반 배송
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="express" />
            빠른 배송
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="pickup" />
            방문 수령
          </Label>
        </RadioGroup>
      </Fieldset>
    </Example>
  )
}

function FieldsetNested() {
  return (
    <Example title="중첩">
      <Fieldset>
        <FieldsetLegend>프로필</FieldsetLegend>
        <Fieldset className="bg-muted/40">
          <FieldsetLegend>공개 정보</FieldsetLegend>
          <Field>
            <FieldLabel htmlFor="fieldset-display">표시 이름</FieldLabel>
            <Input id="fieldset-display" defaultValue="관리자" />
          </Field>
        </Fieldset>
        <Fieldset className="bg-muted/40">
          <FieldsetLegend>비공개 정보</FieldsetLegend>
          <Field>
            <FieldLabel htmlFor="fieldset-phone">전화번호</FieldLabel>
            <Input id="fieldset-phone" placeholder="010-0000-0000" />
          </Field>
        </Fieldset>
      </Fieldset>
    </Example>
  )
}

function FieldsetShipping() {
  return (
    <Example title="배송지">
      <Fieldset>
        <FieldsetLegend>배송지</FieldsetLegend>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="fieldset-zip">우편번호</FieldLabel>
            <Input id="fieldset-zip" placeholder="00000" />
          </Field>
          <Field>
            <FieldLabel htmlFor="fieldset-address">주소</FieldLabel>
            <Input id="fieldset-address" placeholder="서울시 중구" />
            <FieldDescription>도로명 주소를 입력하세요.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <Switch id="fieldset-default-address" defaultChecked />
            <FieldLabel htmlFor="fieldset-default-address">
              기본 배송지로 저장
            </FieldLabel>
          </Field>
        </FieldGroup>
      </Fieldset>
    </Example>
  )
}
