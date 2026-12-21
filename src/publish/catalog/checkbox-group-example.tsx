import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

const fruits = [
  { value: "fuji", label: "후지" },
  { value: "gala", label: "갈라" },
  { value: "granny", label: "그래니 스미스" },
] as const

const fruitValues = fruits.map((fruit) => fruit.value)

const mainPermissions = ["view-dashboard", "manage-users", "access-reports"]
const userManagementPermissions = [
  "create-user",
  "edit-user",
  "delete-user",
  "assign-roles",
]

export default function CheckboxGroupExample() {
  return (
    <ExampleWrapper>
      <CheckboxGroupBasic />
      <CheckboxGroupDefault />
      <CheckboxGroupControlled />
      <CheckboxGroupParent />
      <CheckboxGroupNested />
      <CheckboxGroupDisabled />
      <CheckboxGroupHorizontal />
    </ExampleWrapper>
  )
}

function CheckboxGroupBasic() {
  const id = React.useId()

  return (
    <Example title="기본">
      <div className="flex flex-col gap-2">
        <div id={id} className="text-sm font-medium">
          사과
        </div>
        <CheckboxGroup aria-labelledby={id}>
          {fruits.map((fruit) => (
            <Label key={fruit.value} className="font-normal">
              <Checkbox value={fruit.value} />
              {fruit.label}
            </Label>
          ))}
        </CheckboxGroup>
      </div>
    </Example>
  )
}

function CheckboxGroupDefault() {
  const id = React.useId()

  return (
    <Example title="기본값">
      <div className="flex flex-col gap-2">
        <div id={id} className="text-sm font-medium">
          알림 채널
        </div>
        <CheckboxGroup aria-labelledby={id} defaultValue={["email", "push"]}>
          <Label className="font-normal">
            <Checkbox value="email" />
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
      </div>
    </Example>
  )
}

function CheckboxGroupControlled() {
  const id = React.useId()
  const [value, setValue] = React.useState<string[]>(["docs"])

  return (
    <Example title="제어">
      <div className="flex flex-col gap-2">
        <div id={id} className="text-sm font-medium">
          관심 분야
        </div>
        <CheckboxGroup
          aria-labelledby={id}
          value={value}
          onValueChange={setValue}
        >
          <Label className="font-normal">
            <Checkbox value="docs" />
            문서
          </Label>
          <Label className="font-normal">
            <Checkbox value="design" />
            디자인
          </Label>
          <Label className="font-normal">
            <Checkbox value="dev" />
            개발
          </Label>
        </CheckboxGroup>
        <p className="text-sm text-muted-foreground">
          선택: {value.length ? value.join(", ") : "없음"}
        </p>
      </div>
    </Example>
  )
}

function CheckboxGroupParent() {
  const id = React.useId()
  const [value, setValue] = React.useState<string[]>([])

  return (
    <Example title="부모 체크박스">
      <CheckboxGroup
        aria-labelledby={id}
        value={value}
        onValueChange={setValue}
        allValues={[...fruitValues]}
        className="pl-6"
      >
        <Label id={id} className="-ml-6 font-medium">
          <Checkbox parent />
          사과
        </Label>
        {fruits.map((fruit) => (
          <Label key={fruit.value} className="font-normal">
            <Checkbox value={fruit.value} />
            {fruit.label}
          </Label>
        ))}
      </CheckboxGroup>
    </Example>
  )
}

function CheckboxGroupNested() {
  const id = React.useId()
  const [mainValue, setMainValue] = React.useState<string[]>([])
  const [managementValue, setManagementValue] = React.useState<string[]>([])

  return (
    <Example title="중첩 부모">
      <CheckboxGroup
        aria-labelledby={id}
        value={mainValue}
        onValueChange={(value) => {
          if (value.includes("manage-users")) {
            setManagementValue(userManagementPermissions)
          } else if (
            managementValue.length === userManagementPermissions.length
          ) {
            setManagementValue([])
          }
          setMainValue(value)
        }}
        allValues={mainPermissions}
        className="pl-6"
      >
        <Label id={id} className="-ml-6 font-medium">
          <Checkbox
            parent
            indeterminate={
              managementValue.length > 0 &&
              managementValue.length !== userManagementPermissions.length
            }
          />
          사용자 권한
        </Label>
        <Label className="font-normal">
          <Checkbox value="view-dashboard" />
          대시보드 보기
        </Label>
        <Label className="font-normal">
          <Checkbox value="access-reports" />
          보고서 접근
        </Label>
        <CheckboxGroup
          aria-labelledby="manage-users-caption"
          className="pl-6"
          value={managementValue}
          onValueChange={(value) => {
            if (value.length === userManagementPermissions.length) {
              setMainValue((prev) =>
                Array.from(new Set([...prev, "manage-users"]))
              )
            } else {
              setMainValue((prev) => prev.filter((item) => item !== "manage-users"))
            }
            setManagementValue(value)
          }}
          allValues={userManagementPermissions}
        >
          <Label id="manage-users-caption" className="-ml-6 font-medium">
            <Checkbox parent />
            사용자 관리
          </Label>
          <Label className="font-normal">
            <Checkbox value="create-user" />
            사용자 만들기
          </Label>
          <Label className="font-normal">
            <Checkbox value="edit-user" />
            사용자 수정
          </Label>
          <Label className="font-normal">
            <Checkbox value="delete-user" />
            사용자 삭제
          </Label>
          <Label className="font-normal">
            <Checkbox value="assign-roles" />
            역할 지정
          </Label>
        </CheckboxGroup>
      </CheckboxGroup>
    </Example>
  )
}

function CheckboxGroupDisabled() {
  const id = React.useId()

  return (
    <Example title="비활성">
      <div className="flex flex-col gap-2">
        <div id={id} className="text-sm font-medium">
          고정 옵션
        </div>
        <CheckboxGroup
          aria-labelledby={id}
          defaultValue={["keep"]}
          disabled
        >
          <Label className="font-normal">
            <Checkbox value="keep" />
            유지
          </Label>
          <Label className="font-normal">
            <Checkbox value="archive" />
            보관
          </Label>
        </CheckboxGroup>
      </div>
    </Example>
  )
}

function CheckboxGroupHorizontal() {
  return (
    <Example title="가로 배치">
      <Field>
        <FieldLabel>요일</FieldLabel>
        <CheckboxGroup
          defaultValue={["mon", "wed"]}
          className="flex-row flex-wrap gap-4"
        >
          {[
            ["mon", "월"],
            ["tue", "화"],
            ["wed", "수"],
            ["thu", "목"],
            ["fri", "금"],
          ].map(([value, label]) => (
            <Label key={value} className="font-normal">
              <Checkbox value={value} />
              {label}
            </Label>
          ))}
        </CheckboxGroup>
        <FieldDescription>반복할 요일을 고르세요.</FieldDescription>
      </Field>
    </Example>
  )
}
