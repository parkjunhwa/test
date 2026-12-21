import { useState } from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export default function FieldExample() {
  return (
    <ExampleWrapper>
      <InputFields />
      <TextareaFields />
      <SelectFields />
      <CheckboxFields />
      <RadioFields />
      <SwitchFields />
      <SliderFields />
      <NativeSelectFields />
      <InputOTPFields />
      <HorizontalFields />
    </ExampleWrapper>
  )
}

function InputFields() {
  return (
    <Example title="입력 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="input-basic">기본 입력</FieldLabel>
          <Input id="input-basic" placeholder="텍스트 입력" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-with-desc">
            설명이 있는 입력
          </FieldLabel>
          <Input id="input-with-desc" placeholder="사용자 이름을 입력하세요" />
          <FieldDescription>
            계정에 쓸 고유한 사용자 이름을 고르세요.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-desc-first">이메일 주소</FieldLabel>
          <FieldDescription>
            이메일은 누구와도 공유하지 않습니다.
          </FieldDescription>
          <Input
            id="input-desc-first"
            type="email"
            placeholder="email@example.com"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-required">
            필수 항목 <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="input-required"
            placeholder="필수 항목입니다"
            required
          />
          <FieldDescription>이 항목은 반드시 입력해야 합니다.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-disabled">비활성 입력</FieldLabel>
          <Input id="input-disabled" placeholder="수정할 수 없음" disabled />
          <FieldDescription>이 항목은 현재 비활성화되어 있습니다.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-badge">
            배지가 있는 입력 
            <Badge variant="secondary" className="ml-auto">
              추천
            </Badge>
          </FieldLabel>
          <Input id="input-badge" placeholder="값 입력" />
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="input-invalid">잘못된 입력</FieldLabel>
          <Input
            id="input-invalid"
            placeholder="이 항목에 오류가 있습니다"
            aria-invalid
          />
          <FieldDescription>
            이 항목에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="input-disabled-field">비활성 필드</FieldLabel>
          <Input id="input-disabled-field" placeholder="수정할 수 없음" disabled />
          <FieldDescription>이 항목은 현재 비활성화되어 있습니다.</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function TextareaFields() {
  return (
    <Example title="텍스트 영역 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="textarea-basic">기본 텍스트 영역</FieldLabel>
          <Textarea id="textarea-basic" placeholder="메시지를 입력하세요" />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-comments">댓글</FieldLabel>
          <Textarea
            id="textarea-comments"
            placeholder="생각을 적어 보세요..."
            className="min-h-[100px]"
          />
          <FieldDescription>최대 500자까지 입력할 수 있습니다.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-bio">소개</FieldLabel>
          <FieldDescription>
            몇 문장으로 자기소개를 해 주세요.
          </FieldDescription>
          <Textarea
            id="textarea-bio"
            placeholder="저는..."
            className="min-h-[120px]"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-desc-after">메시지</FieldLabel>
          <Textarea id="textarea-desc-after" placeholder="메시지를 입력하세요" />
          <FieldDescription>
            레이아웃을 시험할 수 있게 메시지를 충분히 길게 입력하세요.
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="textarea-invalid">잘못된 텍스트 영역</FieldLabel>
          <Textarea
            id="textarea-invalid"
            placeholder="이 항목에 오류가 있습니다"
            aria-invalid
          />
          <FieldDescription>
            이 항목에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="textarea-disabled-field">
            비활성 필드
          </FieldLabel>
          <Textarea
            id="textarea-disabled-field"
            placeholder="수정할 수 없음"
            disabled
          />
          <FieldDescription>이 항목은 현재 비활성화되어 있습니다.</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function SelectFields() {
  const basicItems = [
    { label: "옵션을 선택하세요", value: null },
    { label: "옵션 1", value: "option1" },
    { label: "옵션 2", value: "option2" },
    { label: "옵션 3", value: "option3" },
  ]
  const countryItems = [
    { label: "국가를 선택하세요", value: null },
    { label: "미국", value: "us" },
    { label: "영국", value: "uk" },
    { label: "캐나다", value: "ca" },
  ]
  const timezoneItems = [
    { label: "시간대 선택", value: null },
    { label: "UTC", value: "utc" },
    { label: "미국 동부 시간", value: "est" },
    { label: "미국 태평양 시간", value: "pst" },
  ]
  const invalidItems = [
    { label: "이 항목에 오류가 있습니다", value: null },
    { label: "옵션 1", value: "option1" },
    { label: "옵션 2", value: "option2" },
    { label: "옵션 3", value: "option3" },
  ]
  const disabledItems = [
    { label: "선택할 수 없음", value: null },
    { label: "옵션 1", value: "option1" },
    { label: "옵션 2", value: "option2" },
    { label: "옵션 3", value: "option3" },
  ]

  return (
    <Example title="선택 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="select-basic">기본 선택</FieldLabel>
          <Select items={basicItems}>
            <SelectTrigger id="select-basic">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {basicItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="select-country">국가</FieldLabel>
          <Select items={countryItems}>
            <SelectTrigger id="select-country">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {countryItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            현재 거주하는 국가를 선택하세요.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="select-timezone">시간대</FieldLabel>
          <FieldDescription>
            정확한 일정을 위해 현지 시간대를 고르세요.
          </FieldDescription>
          <Select items={timezoneItems}>
            <SelectTrigger id="select-timezone">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {timezoneItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="select-invalid">잘못된 선택</FieldLabel>
          <Select items={invalidItems}>
            <SelectTrigger id="select-invalid" aria-invalid>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {invalidItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>
            이 항목에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="select-disabled-field">
            비활성 필드
          </FieldLabel>
          <Select items={disabledItems} disabled>
            <SelectTrigger id="select-disabled-field">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {disabledItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>이 항목은 현재 비활성화되어 있습니다.</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function NativeSelectFields() {
  return (
    <Example title="기본 선택 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="native-select-basic">
            기본 네이티브 선택
          </FieldLabel>
          <NativeSelect id="native-select-basic">
            <NativeSelectOption value="">옵션을 선택하세요</NativeSelectOption>
            <NativeSelectOption value="option1">옵션 1</NativeSelectOption>
            <NativeSelectOption value="option2">옵션 2</NativeSelectOption>
            <NativeSelectOption value="option3">옵션 3</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-country">국가</FieldLabel>
          <NativeSelect id="native-select-country">
            <NativeSelectOption value="">
              국가를 선택하세요
            </NativeSelectOption>
            <NativeSelectOption value="us">미국</NativeSelectOption>
            <NativeSelectOption value="uk">영국</NativeSelectOption>
            <NativeSelectOption value="ca">캐나다</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>
            현재 거주하는 국가를 선택하세요.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-timezone">시간대</FieldLabel>
          <FieldDescription>
            정확한 일정을 위해 현지 시간대를 고르세요.
          </FieldDescription>
          <NativeSelect id="native-select-timezone">
            <NativeSelectOption value="">시간대 선택</NativeSelectOption>
            <NativeSelectOption value="utc">UTC</NativeSelectOption>
            <NativeSelectOption value="est">미국 동부 시간</NativeSelectOption>
            <NativeSelectOption value="pst">미국 태평양 시간</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="native-select-grouped">
            묶인 옵션
          </FieldLabel>
          <NativeSelect id="native-select-grouped">
            <NativeSelectOption value="">지역 선택</NativeSelectOption>
            <NativeSelectOptGroup label="북미">
              <NativeSelectOption value="us">미국</NativeSelectOption>
              <NativeSelectOption value="ca">캐나다</NativeSelectOption>
              <NativeSelectOption value="mx">멕시코</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="유럽">
              <NativeSelectOption value="uk">영국</NativeSelectOption>
              <NativeSelectOption value="fr">프랑스</NativeSelectOption>
              <NativeSelectOption value="de">독일</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
          <FieldDescription>
            optgroup으로 옵션을 묶은 기본 선택입니다.
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="native-select-invalid">
            잘못된 기본 선택
          </FieldLabel>
          <NativeSelect id="native-select-invalid" aria-invalid>
            <NativeSelectOption value="">
              이 항목에 오류가 있습니다
            </NativeSelectOption>
            <NativeSelectOption value="option1">옵션 1</NativeSelectOption>
            <NativeSelectOption value="option2">옵션 2</NativeSelectOption>
            <NativeSelectOption value="option3">옵션 3</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>
            이 항목에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="native-select-disabled-field">
            비활성 필드
          </FieldLabel>
          <NativeSelect id="native-select-disabled-field" disabled>
            <NativeSelectOption value="">선택할 수 없음</NativeSelectOption>
            <NativeSelectOption value="option1">옵션 1</NativeSelectOption>
            <NativeSelectOption value="option2">옵션 2</NativeSelectOption>
            <NativeSelectOption value="option3">옵션 3</NativeSelectOption>
          </NativeSelect>
          <FieldDescription>이 항목은 현재 비활성화되어 있습니다.</FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function CheckboxFields() {
  return (
    <Example title="체크박스 필드">
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox id="checkbox-basic" defaultChecked />
          <FieldLabel htmlFor="checkbox-basic">
            약관에 동의합니다
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="checkbox-right">
            약관에 동의합니다
          </FieldLabel>
          <Checkbox id="checkbox-right" />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="checkbox-with-desc" />
          <FieldContent>
            <FieldLabel htmlFor="checkbox-with-desc">
              뉴스레터 구독
            </FieldLabel>
            <FieldDescription>
              새 기능과 프로모션 소식을 매주 받습니다.
            </FieldDescription>
          </FieldContent>
        </Field>
        <FieldLabel htmlFor="checkbox-with-title">
          <Field orientation="horizontal">
            <Checkbox id="checkbox-with-title" />
            <FieldContent>
              <FieldTitle>Touch ID 사용</FieldTitle>
              <FieldDescription>
                기기를 빨리 잠금 해제하려면 Touch ID를 켜세요.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldSet>
          <FieldLegend variant="label">환경설정</FieldLegend>
          <FieldDescription>
            경험에 맞게 해당하는 항목을 모두 고르세요.
          </FieldDescription>
          <FieldGroup className="gap-3">
            <Field orientation="horizontal">
              <Checkbox id="pref-dark" />
              <FieldLabel htmlFor="pref-dark">다크 모드</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="pref-compact" />
              <FieldLabel htmlFor="pref-compact">간결한 보기</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="pref-notifications" />
              <FieldLabel htmlFor="pref-notifications">
                알림 사용
              </FieldLabel>
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field data-invalid orientation="horizontal">
          <Checkbox id="checkbox-invalid" aria-invalid />
          <FieldLabel htmlFor="checkbox-invalid">잘못된 체크박스</FieldLabel>
        </Field>
        <Field data-disabled orientation="horizontal">
          <Checkbox id="checkbox-disabled-field" disabled />
          <FieldLabel htmlFor="checkbox-disabled-field">
            비활성 체크박스
          </FieldLabel>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function RadioFields() {
  return (
    <Example title="라디오 필드">
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">구독 요금제</FieldLegend>
          <RadioGroup defaultValue="free">
            <Field orientation="horizontal">
              <RadioGroupItem value="free" id="radio-free" />
              <FieldLabel htmlFor="radio-free">무료 요금제</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="pro" id="radio-pro" />
              <FieldLabel htmlFor="radio-pro">프로 요금제</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="enterprise" id="radio-enterprise" />
              <FieldLabel htmlFor="radio-enterprise">엔터프라이즈</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">배터리 잔량</FieldLegend>
          <FieldDescription>
            원하는 배터리 잔량을 고르세요.
          </FieldDescription>
          <RadioGroup>
            <Field orientation="horizontal">
              <RadioGroupItem value="high" id="battery-high" />
              <FieldLabel htmlFor="battery-high">높음</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="medium" id="battery-medium" />
              <FieldLabel htmlFor="battery-medium">보통</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem value="low" id="battery-low" />
              <FieldLabel htmlFor="battery-low">낮음</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <RadioGroup className="gap-6">
          <Field orientation="horizontal">
            <RadioGroupItem value="option1" id="radio-content-1" />
            <FieldContent>
              <FieldLabel htmlFor="radio-content-1">Touch ID 사용</FieldLabel>
              <FieldDescription>
                기기를 빨리 잠금 해제하려면 Touch ID를 켜세요.
              </FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        <RadioGroup className="gap-3">
          <FieldLabel htmlFor="radio-title-1">
            <Field orientation="horizontal">
              <RadioGroupItem value="title1" id="radio-title-1" />
              <FieldContent>
                <FieldTitle>Touch ID 사용</FieldTitle>
                <FieldDescription>
                  기기를 빨리 잠금 해제하려면 Touch ID를 켜세요.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        </RadioGroup>
        <FieldSet>
          <FieldLegend variant="label">잘못된 라디오 그룹</FieldLegend>
          <RadioGroup>
            <Field data-invalid orientation="horizontal">
              <RadioGroupItem
                value="invalid1"
                id="radio-invalid-1"
                aria-invalid
              />
              <FieldLabel htmlFor="radio-invalid-1">
                잘못된 옵션 1
              </FieldLabel>
            </Field>
            <Field data-invalid orientation="horizontal">
              <RadioGroupItem
                value="invalid2"
                id="radio-invalid-2"
                aria-invalid
              />
              <FieldLabel htmlFor="radio-invalid-2">
                잘못된 옵션 2
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <FieldSet>
          <FieldLegend variant="label">비활성 라디오 그룹</FieldLegend>
          <RadioGroup disabled>
            <Field data-disabled orientation="horizontal">
              <RadioGroupItem
                value="disabled1"
                id="radio-disabled-1"
                disabled
              />
              <FieldLabel htmlFor="radio-disabled-1">
                비활성 옵션 1
              </FieldLabel>
            </Field>
            <Field data-disabled orientation="horizontal">
              <RadioGroupItem
                value="disabled2"
                id="radio-disabled-2"
                disabled
              />
              <FieldLabel htmlFor="radio-disabled-2">
                비활성 옵션 2
              </FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </FieldGroup>
    </Example>
  )
}

function SwitchFields() {
  return (
    <Example title="스위치 필드">
      <FieldGroup>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-airplane">비행기 모드</FieldLabel>
            <FieldDescription>
              비행기 모드를 켜면 모든 연결이 꺼집니다.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-airplane" />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="switch-dark">다크 모드</FieldLabel>
          <Switch id="switch-dark" />
        </Field>
        <Field orientation="horizontal">
          <Switch id="switch-marketing" />
          <FieldContent>
            <FieldLabel htmlFor="switch-marketing">마케팅 이메일</FieldLabel>
            <FieldDescription>
              새 제품과 기능 등의 이메일을 받습니다.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field>
          <FieldLabel>개인정보 설정</FieldLabel>
          <FieldDescription>개인정보 환경설정을 관리하세요.</FieldDescription>
          <Field orientation="horizontal">
            <Switch id="switch-profile" defaultChecked />
            <FieldLabel htmlFor="switch-profile">
              프로필을 다른 사람에게 공개
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id="switch-email" />
            <FieldLabel htmlFor="switch-email">
              프로필에 이메일 표시
            </FieldLabel>
          </Field>
        </Field>
        <Field data-invalid orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-invalid">잘못된 스위치</FieldLabel>
            <FieldDescription>
              이 스위치에 유효성 오류가 있습니다.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-invalid" aria-invalid />
        </Field>
        <Field data-disabled orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch-disabled-field">
              비활성 스위치
            </FieldLabel>
            <FieldDescription>
              이 스위치는 현재 비활성화되어 있습니다.
            </FieldDescription>
          </FieldContent>
          <Switch id="switch-disabled-field" disabled />
        </Field>
      </FieldGroup>
    </Example>
  )
}

function SliderFields() {
  const [volume, setVolume] = useState([50])
  const [brightness, setBrightness] = useState([75])
  const [temperature, setTemperature] = useState([0.3, 0.7])
  const [priceRange, setPriceRange] = useState([25, 75])
  const [colorBalance, setColorBalance] = useState([10, 20, 70])

  return (
    <Example title="슬라이더 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="slider-volume">음량</FieldLabel>
          <Slider
            id="slider-volume"
            value={volume}
            onValueChange={(value) => setVolume(value as number[])}
            max={100}
            step={1}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-brightness">화면 밝기</FieldLabel>
          <Slider
            id="slider-brightness"
            value={brightness}
            onValueChange={(value) => setBrightness(value as number[])}
            max={100}
            step={5}
          />
          <FieldDescription>
            Current brightness: {brightness[0]}%
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-quality">화질</FieldLabel>
          <FieldDescription>
            화질이 높을수록 데이터 사용량이 늘어납니다.
          </FieldDescription>
          <Slider
            id="slider-quality"
            defaultValue={[720]}
            max={1080}
            min={360}
            step={360}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-temperature">
            온도 범위
          </FieldLabel>
          <Slider
            id="slider-temperature"
            value={temperature}
            onValueChange={(value) => setTemperature(value as number[])}
            min={0}
            max={1}
            step={0.1}
          />
          <FieldDescription>
            Range: {temperature[0].toFixed(1)} - {temperature[1].toFixed(1)}
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-price-range">가격 범위</FieldLabel>
          <Slider
            id="slider-price-range"
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as number[])}
            max={100}
            step={5}
          />
          <FieldDescription>
            ₩{priceRange[0].toLocaleString("ko-KR")},000 - ₩{priceRange[1].toLocaleString("ko-KR")},000
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="slider-color-balance">색 균형</FieldLabel>
          <Slider
            id="slider-color-balance"
            value={colorBalance}
            onValueChange={(value) => setColorBalance(value as number[])}
            max={100}
            step={10}
          />
          <FieldDescription>
            빨강: {colorBalance[0]}%, 초록: {colorBalance[1]}%, 파랑: 
            {colorBalance[2]}%
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="slider-invalid">잘못된 슬라이더</FieldLabel>
          <Slider
            id="slider-invalid"
            defaultValue={[30]}
            max={100}
            aria-invalid
          />
          <FieldDescription>
            이 슬라이더에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="slider-disabled-field">
            비활성 슬라이더
          </FieldLabel>
          <Slider
            id="slider-disabled-field"
            defaultValue={[50]}
            max={100}
            disabled
          />
          <FieldDescription>
            이 슬라이더는 현재 비활성화되어 있습니다.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function InputOTPFields() {
  const [value, setValue] = useState("")
  const [pinValue, setPinValue] = useState("")

  return (
    <Example title="OTP 입력 필드">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="otp-basic">인증 코드</FieldLabel>
          <InputOTP id="otp-basic" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-with-desc">OTP 입력</FieldLabel>
          <InputOTP
            id="otp-with-desc"
            maxLength={6}
            value={value}
            onChange={setValue}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            이메일로 보낸 6자리 코드를 입력하세요.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-separator">
            2단계 인증
          </FieldLabel>
          <InputOTP id="otp-separator" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            인증 앱의 코드를 입력하세요.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="otp-pin">PIN 코드</FieldLabel>
          <InputOTP
            id="otp-pin"
            maxLength={4}
            pattern={REGEXP_ONLY_DIGITS}
            value={pinValue}
            onChange={setPinValue}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            숫자 4자리 PIN을 입력하세요.
          </FieldDescription>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="otp-invalid">잘못된 OTP</FieldLabel>
          <InputOTP id="otp-invalid" maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} aria-invalid />
              <InputOTPSlot index={1} aria-invalid />
              <InputOTPSlot index={2} aria-invalid />
              <InputOTPSlot index={3} aria-invalid />
              <InputOTPSlot index={4} aria-invalid />
              <InputOTPSlot index={5} aria-invalid />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            이 OTP 항목에 유효성 오류가 있습니다.
          </FieldDescription>
        </Field>
        <Field data-disabled>
          <FieldLabel htmlFor="otp-disabled-field">비활성 OTP</FieldLabel>
          <InputOTP id="otp-disabled-field" maxLength={6} disabled>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            이 OTP 항목은 현재 비활성화되어 있습니다.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function HorizontalFields() {
  const basicItems = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "주황", value: "orange" },
  ]

  return (
    <Example title="가로 필드">
      <FieldGroup className="**:data-[slot=field-content]:min-w-48">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-input">사용자 이름</FieldLabel>
            <FieldDescription>원하는 사용자 이름을 입력하세요.</FieldDescription>
          </FieldContent>
          <Input id="horizontal-input" placeholder="honggildong" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-textarea">소개</FieldLabel>
            <FieldDescription>
              짧은 자기소개를 작성하세요.
            </FieldDescription>
          </FieldContent>
          <Textarea
            id="horizontal-textarea"
            placeholder="자기소개를 입력하세요..."
          />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-switch">
              이메일 알림
            </FieldLabel>
            <FieldDescription>
              계정 관련 이메일을 받습니다.
            </FieldDescription>
          </FieldContent>
          <Switch id="horizontal-switch" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-select">좋아하는 과일</FieldLabel>
            <FieldDescription>좋아하는 과일을 고르세요.</FieldDescription>
          </FieldContent>
          <Select items={basicItems}>
            <SelectTrigger id="horizontal-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {basicItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-native-select">국가</FieldLabel>
            <FieldDescription>국가를 선택하세요.</FieldDescription>
          </FieldContent>
          <NativeSelect id="horizontal-native-select">
            <NativeSelectOption value="">국가 선택</NativeSelectOption>
            <NativeSelectOption value="us">미국</NativeSelectOption>
            <NativeSelectOption value="uk">영국</NativeSelectOption>
            <NativeSelectOption value="ca">캐나다</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="horizontal-slider">음량</FieldLabel>
            <FieldDescription>음량을 조절하세요.</FieldDescription>
          </FieldContent>
          <Slider id="horizontal-slider" defaultValue={[50]} max={100} />
        </Field>
      </FieldGroup>
    </Example>
  )
}
