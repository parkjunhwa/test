import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormField,
  FormFieldControl,
  FormFieldDescription,
  FormFieldError,
  FormFieldLabel,
} from "@/components/ui/form"

export default function FormExample() {
  return (
    <ExampleWrapper>
      <FormBasic />
      <FormRequired />
      <FormServerError />
      <FormOnChange />
      <FormOnBlur />
      <FormCustomValidate />
      <FormSubmitObject />
      <FormDisabled />
    </ExampleWrapper>
  )
}

function FormBasic() {
  const [message, setMessage] = React.useState("")

  return (
    <Example title="기본">
      <Form
        onFormSubmit={(values) => {
          setMessage(`${String(values.email ?? "")} 로 저장했습니다.`)
        }}
      >
        <FormField name="email">
          <FormFieldLabel>이메일</FormFieldLabel>
          <FormFieldControl
            type="email"
            required
            placeholder="email@example.com"
          />
          <FormFieldDescription>업무용 이메일을 입력하세요.</FormFieldDescription>
          <FormFieldError />
        </FormField>
        <Button type="submit" className="w-fit">
          저장
        </Button>
        {message ? (
          <p className="text-sm text-muted-foreground">{message}</p>
        ) : null}
      </Form>
    </Example>
  )
}

function FormRequired() {
  return (
    <Example title="필수 입력">
      <Form>
        <FormField name="username">
          <FormFieldLabel>사용자 이름</FormFieldLabel>
          <FormFieldControl required minLength={3} placeholder="3자 이상" />
          <FormFieldError />
        </FormField>
        <Button type="submit" className="w-fit">
          확인
        </Button>
      </Form>
    </Example>
  )
}

function FormServerError() {
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [loading, setLoading] = React.useState(false)

  return (
    <Example title="서버 오류">
      <Form
        errors={errors}
        onSubmit={async (event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          const username = String(formData.get("username") ?? "")
          setLoading(true)
          await new Promise((resolve) => window.setTimeout(resolve, 400))
          setErrors(
            username === "admin"
              ? { username: "admin은 예약된 이름입니다." }
              : {}
          )
          setLoading(false)
        }}
      >
        <FormField name="username">
          <FormFieldLabel>사용자 이름</FormFieldLabel>
          <FormFieldControl defaultValue="admin" required />
          <FormFieldError />
        </FormField>
        <Button type="submit" className="w-fit" disabled={loading}>
          {loading ? "확인 중…" : "제출"}
        </Button>
      </Form>
    </Example>
  )
}

function FormOnChange() {
  return (
    <Example title="입력 중 검증">
      <Form validationMode="onChange">
        <FormField name="code">
          <FormFieldLabel>코드</FormFieldLabel>
          <FormFieldControl required pattern="[A-Z]{3}" placeholder="ABC" />
          <FormFieldDescription>영문 대문자 3자입니다.</FormFieldDescription>
          <FormFieldError />
        </FormField>
      </Form>
    </Example>
  )
}

function FormOnBlur() {
  return (
    <Example title="포커스 해제 검증">
      <Form validationMode="onBlur">
        <FormField name="homepage">
          <FormFieldLabel>홈페이지</FormFieldLabel>
          <FormFieldControl
            type="url"
            required
            placeholder="https://example.com"
          />
          <FormFieldError />
        </FormField>
      </Form>
    </Example>
  )
}

function FormCustomValidate() {
  return (
    <Example title="사용자 검증">
      <Form>
        <FormField
          name="age"
          validate={(value) => {
            const age = Number(value)
            if (!Number.isFinite(age) || age < 19) {
              return "19세 이상만 가입할 수 있습니다."
            }
            return null
          }}
        >
          <FormFieldLabel>나이</FormFieldLabel>
          <FormFieldControl type="number" required placeholder="19" />
          <FormFieldError />
        </FormField>
        <Button type="submit" className="w-fit">
          가입
        </Button>
      </Form>
    </Example>
  )
}

function FormSubmitObject() {
  const [payload, setPayload] = React.useState("")

  return (
    <Example title="객체로 제출">
      <Form
        onFormSubmit={(values) => {
          setPayload(JSON.stringify(values))
        }}
      >
        <FormField name="product">
          <FormFieldLabel>상품</FormFieldLabel>
          <FormFieldControl defaultValue="노트북" />
        </FormField>
        <FormField name="quantity">
          <FormFieldLabel>수량</FormFieldLabel>
          <FormFieldControl type="number" defaultValue={1} min={1} />
        </FormField>
        <Button type="submit" className="w-fit">
          주문
        </Button>
        {payload ? (
          <p className="text-sm text-muted-foreground">{payload}</p>
        ) : null}
      </Form>
    </Example>
  )
}

function FormDisabled() {
  return (
    <Example title="비활성 필드">
      <Form>
        <FormField name="org" disabled>
          <FormFieldLabel>조직</FormFieldLabel>
          <FormFieldControl defaultValue="샘플데쉬보드" />
          <FormFieldDescription>조직 이름은 변경할 수 없습니다.</FormFieldDescription>
        </FormField>
        <FormField name="nickname">
          <FormFieldLabel>별칭</FormFieldLabel>
          <FormFieldControl placeholder="별칭" />
        </FormField>
        <Button type="submit" className="w-fit">
          저장
        </Button>
      </Form>
    </Example>
  )
}
