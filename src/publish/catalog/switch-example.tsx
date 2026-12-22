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
  FieldTitle,
} from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchExample() {
  return (
    <ExampleWrapper>
      <SwitchBasic />
      <SwitchWithDescription />
      <SwitchWithLabel />
      <SwitchDisabled />
      <SwitchSizes />
      <SwitchControlled />
      <SwitchInvalid />
      <SwitchRtl />
    </ExampleWrapper>
  )
}

function SwitchBasic() {
  return (
    <Example title="기본">
      <Field orientation="horizontal">
        <Switch id="switch-basic" />
        <FieldLabel htmlFor="switch-basic">비행기 모드</FieldLabel>
      </Field>
    </Example>
  )
}

function SwitchWithLabel() {
  return (
    <Example title="레이블 포함">
      <div className="flex items-center gap-2">
        <Switch id="switch-bluetooth" defaultChecked />
        <Label htmlFor="switch-bluetooth">블루투스</Label>
      </div>
    </Example>
  )
}

function SwitchWithDescription() {
  return (
    <Example title="설명 포함">
      <FieldLabel htmlFor="switch-focus-mode">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>기기 간 공유</FieldTitle>
            <FieldDescription>
              집중 모드는 기기 간에 공유되며, 앱을 떠나면 꺼집니다.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-focus-mode" />
        </Field>
      </FieldLabel>
    </Example>
  )
}

function SwitchDisabled() {
  return (
    <Example title="비활성">
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-2">
          <Switch id="switch-disabled-unchecked" disabled />
          <Label htmlFor="switch-disabled-unchecked">
            비활성 (선택 안 됨)
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="switch-disabled-checked" defaultChecked disabled />
          <Label htmlFor="switch-disabled-checked">비활성 (선택됨)</Label>
        </div>
      </div>
    </Example>
  )
}

function SwitchSizes() {
  return (
    <Example title="크기">
      <div className="flex flex-col gap-12">
        <div className="flex items-center gap-2">
          <Switch id="switch-size-sm" size="sm" />
          <Label htmlFor="switch-size-sm">작게</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="switch-size-default" size="default" />
          <Label htmlFor="switch-size-default">기본</Label>
        </div>
      </div>
    </Example>
  )
}

function SwitchControlled() {
  const [checked, setChecked] = React.useState(false)

  return (
    <Example title="제어됨">
      <Field orientation="horizontal">
        <Switch
          id="switch-controlled"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <FieldLabel htmlFor="switch-controlled">
          {checked ? "알림 켜짐" : "알림 꺼짐"}
        </FieldLabel>
      </Field>
    </Example>
  )
}

function SwitchInvalid() {
  return (
    <Example title="잘못됨">
      <Field orientation="horizontal" data-invalid>
        <Switch id="switch-invalid" aria-invalid />
        <FieldLabel htmlFor="switch-invalid">필수 설정을 켜 주세요</FieldLabel>
      </Field>
    </Example>
  )
}

function SwitchRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Field orientation="horizontal">
          <Switch id="switch-rtl" defaultChecked />
          <FieldLabel htmlFor="switch-rtl">وضع الطيران</FieldLabel>
        </Field>
      </DirectionProvider>
    </Example>
  )
}
