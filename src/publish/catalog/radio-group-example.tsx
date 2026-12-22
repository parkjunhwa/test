"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupExample() {
  return (
    <ExampleWrapper>
      <RadioGroupBasic />
      <RadioGroupWithDescriptions />
      <RadioGroupWithFieldSet />
      <RadioGroupGrid />
      <RadioGroupDisabled />
      <RadioGroupInvalid />
      <RadioGroupControlled />
      <RadioGroupRtl />
    </ExampleWrapper>
  )
}

function RadioGroupBasic() {
  return (
    <Example title="기본">
      <RadioGroup defaultValue="comfortable">
        <Field orientation="horizontal">
          <RadioGroupItem value="default" id="r1" />
          <FieldLabel htmlFor="r1" className="font-normal">
            기본
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="comfortable" id="r2" />
          <FieldLabel htmlFor="r2" className="font-normal">
            편안하게
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="compact" id="r3" />
          <FieldLabel htmlFor="r3" className="font-normal">
            컴팩트
          </FieldLabel>
        </Field>
      </RadioGroup>
    </Example>
  )
}

function RadioGroupWithDescriptions() {
  return (
    <Example title="설명 포함">
      <RadioGroup defaultValue="plus">
        <FieldLabel htmlFor="plus-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <div className="font-medium">플러스</div>
              <FieldDescription>
                개인과 작은 팀을 위해
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="plus" id="plus-plan" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="pro-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <div className="font-medium">프로</div>
              <FieldDescription>성장하는 회사를 위해</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="pro" id="pro-plan" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="enterprise-plan">
          <Field orientation="horizontal">
            <FieldContent>
              <div className="font-medium">엔터프라이즈</div>
              <FieldDescription>
                큰 팀과 기업을 위해
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="enterprise" id="enterprise-plan" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </Example>
  )
}

function RadioGroupWithFieldSet() {
  return (
    <Example title="필드셋 포함">
      <FieldSet>
        <FieldLegend>배터리 잔량</FieldLegend>
        <FieldDescription>
          원하는 배터리 잔량을 고르세요.
        </FieldDescription>
        <RadioGroup defaultValue="medium">
          <Field orientation="horizontal">
            <RadioGroupItem value="high" id="battery-high" />
            <FieldLabel htmlFor="battery-high" className="font-normal">
              높음
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="medium" id="battery-medium" />
            <FieldLabel htmlFor="battery-medium" className="font-normal">
              보통
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="low" id="battery-low" />
            <FieldLabel htmlFor="battery-low" className="font-normal">
              낮음
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
    </Example>
  )
}

function RadioGroupGrid() {
  return (
    <Example title="격자 레이아웃">
      <RadioGroup defaultValue="medium" className="grid grid-cols-2 gap-2">
        <FieldLabel htmlFor="size-small">
          <Field orientation="horizontal">
            <RadioGroupItem value="small" id="size-small" />
            <div className="font-medium">작게</div>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="size-medium">
          <Field orientation="horizontal">
            <RadioGroupItem value="medium" id="size-medium" />
            <div className="font-medium">보통</div>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="size-large">
          <Field orientation="horizontal">
            <RadioGroupItem value="large" id="size-large" />
            <div className="font-medium">크게</div>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="size-xlarge">
          <Field orientation="horizontal">
            <RadioGroupItem value="xlarge" id="size-xlarge" />
            <div className="font-medium">아주 크게</div>
          </Field>
        </FieldLabel>
      </RadioGroup>
    </Example>
  )
}

function RadioGroupDisabled() {
  return (
    <Example title="비활성">
      <RadioGroup defaultValue="option2" disabled>
        <Field orientation="horizontal">
          <RadioGroupItem value="option1" id="disabled-1" />
          <FieldLabel htmlFor="disabled-1" className="font-normal">
            옵션 1
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="option2" id="disabled-2" />
          <FieldLabel htmlFor="disabled-2" className="font-normal">
            옵션 2
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="option3" id="disabled-3" />
          <FieldLabel htmlFor="disabled-3" className="font-normal">
            옵션 3
          </FieldLabel>
        </Field>
      </RadioGroup>
    </Example>
  )
}

function RadioGroupInvalid() {
  return (
    <Example title="잘못됨">
      <FieldSet>
        <FieldLegend>알림 환경설정</FieldLegend>
        <FieldDescription>
          알림을 받는 방법을 고르세요.
        </FieldDescription>
        <RadioGroup defaultValue="email">
          <Field orientation="horizontal" data-invalid>
            <RadioGroupItem value="email" id="invalid-email" aria-invalid />
            <FieldLabel htmlFor="invalid-email" className="font-normal">
              이메일만
            </FieldLabel>
          </Field>
          <Field orientation="horizontal" data-invalid>
            <RadioGroupItem value="sms" id="invalid-sms" aria-invalid />
            <FieldLabel htmlFor="invalid-sms" className="font-normal">
              문자만
            </FieldLabel>
          </Field>
          <Field orientation="horizontal" data-invalid>
            <RadioGroupItem value="both" id="invalid-both" aria-invalid />
            <FieldLabel htmlFor="invalid-both" className="font-normal">
              이메일과 문자 모두
            </FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
    </Example>
  )
}

function RadioGroupControlled() {
  const [value, setValue] = React.useState("comfortable")

  return (
    <Example title="제어됨">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">선택: {value}</p>
        <RadioGroup value={value} onValueChange={setValue}>
          <Field orientation="horizontal">
            <RadioGroupItem value="default" id="controlled-default" />
            <FieldLabel htmlFor="controlled-default" className="font-normal">
              기본
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="comfortable" id="controlled-comfortable" />
            <FieldLabel htmlFor="controlled-comfortable" className="font-normal">
              편안하게
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="compact" id="controlled-compact" />
            <FieldLabel htmlFor="controlled-compact" className="font-normal">
              컴팩트
            </FieldLabel>
          </Field>
        </RadioGroup>
      </div>
    </Example>
  )
}

function RadioGroupRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <RadioGroup defaultValue="comfortable">
          <Field orientation="horizontal">
            <RadioGroupItem value="default" id="rtl-default" />
            <FieldLabel htmlFor="rtl-default" className="font-normal">
              افتراضي
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="comfortable" id="rtl-comfortable" />
            <FieldLabel htmlFor="rtl-comfortable" className="font-normal">
              مريح
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="compact" id="rtl-compact" />
            <FieldLabel htmlFor="rtl-compact" className="font-normal">
              مضغوط
            </FieldLabel>
          </Field>
        </RadioGroup>
      </DirectionProvider>
    </Example>
  )
}
