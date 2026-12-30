import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function InputExample() {
  return (
    <ExampleWrapper>
      <InputBasic />
      <InputInvalid />
      <InputWithLabel />
      <InputWithDescription />
      <InputDisabled />
      <InputTypes />
      <InputThousands />
      <InputWithSelect />
      <InputWithButton />
      <InputWithNativeSelect />
      <InputForm />
    </ExampleWrapper>
  )
}

function InputBasic() {
  return (
    <Example title="기본">
      <Input type="email" placeholder="이메일" />
    </Example>
  )
}

function InputInvalid() {
  return (
    <Example title="잘못됨">
      <Input type="text" placeholder="오류" aria-invalid="true" />
    </Example>
  )
}

function InputWithLabel() {
  return (
    <Example title="레이블 포함">
      <Field>
        <FieldLabel htmlFor="input-demo-email">이메일</FieldLabel>
        <Input
          id="input-demo-email"
          type="email"
          placeholder="name@example.com"
        />
      </Field>
    </Example>
  )
}

function InputWithDescription() {
  return (
    <Example title="설명 포함">
      <Field>
        <FieldLabel htmlFor="input-demo-username">사용자 이름</FieldLabel>
        <Input
          id="input-demo-username"
          type="text"
          placeholder="사용자 이름을 입력하세요"
        />
        <FieldDescription>
          계정에 쓸 고유한 사용자 이름을 고르세요.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function InputDisabled() {
  return (
    <Example title="비활성">
      <Field>
        <FieldLabel htmlFor="input-demo-disabled">이메일</FieldLabel>
        <Input
          id="input-demo-disabled"
          type="email"
          placeholder="이메일"
          disabled
        />
      </Field>
    </Example>
  )
}

function InputTypes() {
  return (
    <Example title="입력 유형">
      <div className="flex w-full flex-col gap-6">
        <Field>
          <FieldLabel htmlFor="input-demo-password">비밀번호</FieldLabel>
          <Input
            id="input-demo-password"
            type="password"
            placeholder="비밀번호"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-tel">전화</FieldLabel>
          <Input
            id="input-demo-tel"
            type="tel"
            placeholder="+82 10-1234-5678"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-url">URL</FieldLabel>
          <Input
            id="input-demo-url"
            type="url"
            placeholder="https://example.com"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-search">검색</FieldLabel>
          <Input id="input-demo-search" type="search" placeholder="검색" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-number">숫자</FieldLabel>
          <Input id="input-demo-number" type="number" placeholder="123" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-date">날짜</FieldLabel>
          <Input id="input-demo-date" type="date" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-time">시간</FieldLabel>
          <Input id="input-demo-time" type="time" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-demo-file">파일</FieldLabel>
          <Input id="input-demo-file" type="file" />
        </Field>
      </div>
    </Example>
  )
}

function formatThousands(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

function digitCountBefore(value: string, caret: number) {
  return value.slice(0, caret).replace(/\D/g, "").length
}

function caretFromDigitCount(formatted: string, digits: number) {
  if (digits <= 0) return 0

  let seen = 0
  for (let index = 0; index < formatted.length; index += 1) {
    if (/\d/.test(formatted[index] ?? "")) {
      seen += 1
      if (seen === digits) return index + 1
    }
  }

  return formatted.length
}

function InputThousands() {
  const [digits, setDigits] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const caretDigitsRef = React.useRef(0)
  const formatted = formatThousands(digits)

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value
    const caret = event.target.selectionStart ?? nextValue.length
    caretDigitsRef.current = digitCountBefore(nextValue, caret)
    setDigits(nextValue.replace(/\D/g, ""))
  }

  React.useLayoutEffect(() => {
    const node = inputRef.current
    if (!node || document.activeElement !== node) return
    const caret = caretFromDigitCount(node.value, caretDigitsRef.current)
    node.setSelectionRange(caret, caret)
  }, [digits])

  return (
    <Example title="천 단위 구분">
      <Field>
        <FieldLabel htmlFor="input-demo-thousands">금액</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText aria-hidden="true">₩</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            ref={inputRef}
            id="input-demo-thousands"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="1,000,000"
            value={formatted}
            onChange={handleChange}
            className="text-right tabular-nums"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText aria-hidden="true">원</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>
          숫자만 입력할 수 있고, 세 자리마다 쉼표가 표시됩니다.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function InputWithSelect() {
  return (
    <Example title="선택 포함">
      <div className="flex w-full gap-2">
        <Input type="text" placeholder="금액 입력" className="flex-1" />
        <Select defaultValue="krw">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="krw">KRW</SelectItem>
              <SelectItem value="eur">EUR</SelectItem>
              <SelectItem value="gbp">GBP</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function InputWithButton() {
  return (
    <Example title="버튼 포함">
      <div className="flex w-full gap-2">
        <Input type="search" placeholder="검색..." className="flex-1" />
        <Button>검색</Button>
      </div>
    </Example>
  )
}

function InputWithNativeSelect() {
  return (
    <Example title="기본 선택 포함">
      <div className="flex w-full gap-2">
        <Input type="tel" placeholder="10-1234-5678" className="flex-1" />
        <NativeSelect defaultValue="+82">
          <NativeSelectOption value="+82">+82</NativeSelectOption>
          <NativeSelectOption value="+44">+44</NativeSelectOption>
          <NativeSelectOption value="+46">+46</NativeSelectOption>
        </NativeSelect>
      </div>
    </Example>
  )
}

function InputForm() {
  return (
    <Example title="양식">
      <form className="w-full">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-name">이름</FieldLabel>
            <Input id="form-name" type="text" placeholder="김민준" />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">이메일</FieldLabel>
            <Input
              id="form-email"
              type="email"
              placeholder="john@example.com"
            />
            <FieldDescription>
              이메일은 누구와도 공유하지 않습니다.
            </FieldDescription>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="form-phone">전화</FieldLabel>
              <Input
                id="form-phone"
                type="tel"
                placeholder="+82 10-1234-5678"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="form-country">국가</FieldLabel>
              <Select defaultValue="us">
                <SelectTrigger id="form-country">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="us">미국</SelectItem>
                    <SelectItem value="uk">영국</SelectItem>
                    <SelectItem value="ca">캐나다</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="form-address">주소</FieldLabel>
            <Input id="form-address" type="text" placeholder="서울시 중구 세종대로 110" />
          </Field>
          <Field orientation="horizontal">
            <Button type="button" variant="outline">
              취소
            </Button>
            <Button type="submit">제출</Button>
          </Field>
        </FieldGroup>
      </form>
    </Example>
  )
}
