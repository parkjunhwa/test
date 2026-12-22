"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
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
import { Switch } from "@/components/ui/switch"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"

export default function DialogExample() {
  return (
    <ExampleWrapper>
      <DialogBasic />
      <DialogWithForm />
      <DialogScrollableContent />
      <DialogWithStickyFooter />
      <DialogNoCloseButton />
      <DialogNested />
      <DialogNonModal />
      <DialogRtl />
      <DialogChatSettings />
    </ExampleWrapper>
  )
}

function DialogBasic() {
  return (
    <Example title="기본" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>변경 내용을 저장할까요?</DialogTitle>
            <DialogDescription>
              저장하지 않은 내용은 이 창을 닫으면 사라집니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              취소
            </DialogClose>
            <Button>저장</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function DialogNested() {
  return (
    <Example title="중첩" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>알림 설정</DialogTitle>
            <DialogDescription>
              아래에서 세부 설정을 열 수 있습니다. 안쪽 창을 닫아도 이 창은 남습니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Dialog>
              <DialogTrigger render={<Button />}>세부 설정 열기</DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>세부 설정</DialogTitle>
                  <DialogDescription>
                    중첩된 대화상자입니다. 부모 창은 뒤에 그대로 있습니다.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter showCloseButton>
                  <Button>적용</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function DialogNonModal() {
  return (
    <Example title="비모달" className="items-center justify-center">
      <Dialog modal={false} disablePointerDismissal>
        <DialogTrigger render={<Button variant="outline" />}>
          비모달 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>비모달 대화상자</DialogTitle>
            <DialogDescription>
              이 창이 열려 있어도 뒤쪽 화면을 계속 조작할 수 있습니다.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function DialogRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            فتح الحوار
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>هل تريد حفظ التغييرات؟</DialogTitle>
              <DialogDescription>
                إذا أغلقت هذه النافذة دون حفظ، ستفقد التعديلات.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                إلغاء
              </DialogClose>
              <Button>حفظ</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DirectionProvider>
    </Example>
  )
}

function DialogWithForm() {
  return (
    <Example title="양식 포함" className="items-center justify-center">
      <Dialog>
        <form>
          <DialogTrigger render={<Button variant="outline" />}>
            프로필 편집
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>프로필 편집</DialogTitle>
              <DialogDescription>
                여기서 프로필을 수정하세요. 끝나면 저장을 누르세요. 바로 반영됩니다.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name-1">이름</FieldLabel>
                <Input id="name-1" name="name" defaultValue="페드로" />
              </Field>
              <Field>
                <FieldLabel htmlFor="username-1">사용자 이름</FieldLabel>
                <Input
                  id="username-1"
                  name="username"
                  defaultValue="@peduarte"
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                취소
              </DialogClose>
              <Button type="submit">변경 내용 저장</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </Example>
  )
}

function DialogScrollableContent() {
  return (
    <Example title="스크롤되는 내용" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          스크롤되는 내용
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>스크롤되는 내용</DialogTitle>
            <DialogDescription>
              내용이 스크롤되는 대화상자입니다.
            </DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar max-h-[70vh] overflow-y-auto style-vega:-mx-6 style-vega:px-6 style-nova:-mx-4 style-nova:px-4 style-lyra:-mx-4 style-lyra:px-4 style-maia:-mx-6 style-maia:px-6 style-mira:-mx-4 style-mira:px-4 style-luma:-mx-6 style-luma:px-6 style-rhea:-mx-6 style-rhea:px-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <p
                key={index}
                className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
              >
                샘플 대시보드는 화면 너비에 맞춰 카드와 메뉴를 배치합니다.
                이 문단은 내용이 길어졌을 때 대화상자가 어떻게 스크롤되는지
                확인하기 위한 예시입니다. 제목과 버튼은 한글로 두고,
                본문은 실제 문서처럼 여러 줄로 이어집니다.
              </p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function DialogWithStickyFooter() {
  return (
    <Example title="고정 바닥글 포함" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          고정 바닥글
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>스크롤되는 내용</DialogTitle>
            <DialogDescription>
              내용이 스크롤되는 대화상자입니다.
            </DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar max-h-[70vh] overflow-y-auto style-vega:-mx-6 style-vega:px-6 style-nova:-mx-4 style-nova:px-4 style-lyra:-mx-4 style-lyra:px-4 style-maia:-mx-6 style-maia:px-6 style-mira:-mx-4 style-mira:px-4 style-luma:-mx-6 style-luma:px-6 style-rhea:-mx-6 style-rhea:px-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <p
                key={index}
                className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
              >
                샘플 대시보드는 화면 너비에 맞춰 카드와 메뉴를 배치합니다.
                이 문단은 내용이 길어졌을 때 대화상자가 어떻게 스크롤되는지
                확인하기 위한 예시입니다. 제목과 버튼은 한글로 두고,
                본문은 실제 문서처럼 여러 줄로 이어집니다.
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              닫기
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function DialogNoCloseButton() {
  return (
    <Example title="닫기 버튼 없음" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          닫기 버튼 없음
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>닫기 버튼 없음</DialogTitle>
            <DialogDescription>
              이 대화상자에는 오른쪽 위 닫기 버튼이 없습니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              닫기
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

const spokenLanguages = [
  { label: "자동", value: "auto" },
  { label: "영어", value: "en" },
  { label: "스페인어", value: "es" },
  { label: "프랑스어", value: "fr" },
  { label: "독일어", value: "de" },
  { label: "이탈리아어", value: "it" },
  { label: "포르투갈어", value: "pt" },
  { label: "러시아어", value: "ru" },
  { label: "중국어", value: "zh" },
  { label: "일본어", value: "ja" },
  { label: "한국어", value: "ko" },
  { label: "아랍어", value: "ar" },
  { label: "힌디어", value: "hi" },
  { label: "벵골어", value: "bn" },
  { label: "텔루구어", value: "te" },
  { label: "마라티어", value: "mr" },
  { label: "칸나다어", value: "kn" },
  { label: "말라얄람어", value: "ml" },
]

const voices = [
  { label: "김사만다", value: "samantha" },
  { label: "김민재", value: "alex" },
  { label: "한도윤", value: "fred" },
  { label: "김빅토리아", value: "victoria" },
  { label: "김민호", value: "tom" },
  { label: "김하은", value: "karen" },
  { label: "김샘", value: "sam" },
  { label: "정우진", value: "daniel" },
]

const themes = [
  { label: "라이트", value: "light" },
  { label: "다크", value: "dark" },
  { label: "시스템", value: "system" },
]

const accents = [
  { label: "기본", value: "default" },
  { label: "빨강", value: "red" },
  { label: "파랑", value: "blue" },
  { label: "초록", value: "green" },
  { label: "보라", value: "purple" },
  { label: "분홍", value: "pink" },
]

function DialogChatSettings() {
  const [tab, setTab] = React.useState("general")
  const [theme, setTheme] = React.useState("system")
  const [accentColor, setAccentColor] = React.useState("default")
  const [spokenLanguage, setSpokenLanguage] = React.useState("en")
  const [voice, setVoice] = React.useState("samantha")

  return (
    <Example title="채팅 설정" className="items-center justify-center">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          채팅 설정
        </DialogTrigger>
        <DialogContent className="min-w-md">
          <DialogHeader>
            <DialogTitle>채팅 설정</DialogTitle>
            <DialogDescription>
              채팅 설정을 바꾸세요. 테마, 강조색, 음성 언어, 목소리, 성격, 사용자 지시를 고를 수 있습니다.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <NativeSelect
              value={tab}
              onChange={(e) => setTab(e.target.value)}
              className="w-full md:hidden"
            >
              <NativeSelectOption value="general">일반</NativeSelectOption>
              <NativeSelectOption value="notifications">
                알림
              </NativeSelectOption>
              <NativeSelectOption value="personalization">
                개인화
              </NativeSelectOption>
              <NativeSelectOption value="security">보안</NativeSelectOption>
            </NativeSelect>
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="hidden w-full md:flex">
                <TabsTrigger value="general">일반</TabsTrigger>
                <TabsTrigger value="notifications">알림</TabsTrigger>
                <TabsTrigger value="personalization">
                  개인화
                </TabsTrigger>
                <TabsTrigger value="security">보안</TabsTrigger>
              </TabsList>
              <div className="rounded-lg border p-6 **:data-[slot=select-trigger]:min-w-[125px] style-vega:min-h-[550px] style-nova:min-h-[460px] style-lyra:min-h-[450px] style-lyra:rounded-none style-maia:min-h-[550px] style-maia:rounded-xl style-mira:min-h-[450px] style-mira:rounded-md style-luma:min-h-[550px] style-luma:rounded-xl style-rhea:min-h-[480px] style-rhea:rounded-2xl">
                <TabsContent value="general">
                  <FieldSet>
                    <FieldGroup>
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="theme">테마</FieldLabel>
                        <Select
                          items={themes}
                          value={theme}
                          onValueChange={(value) => setTheme(value as string)}
                        >
                          <SelectTrigger id="theme">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent align="end">
                            <SelectGroup>
                              {themes.map((theme) => (
                                <SelectItem
                                  key={theme.value}
                                  value={theme.value}
                                >
                                  {theme.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="accent-color">
                          강조색
                        </FieldLabel>
                        <Select
                          items={accents}
                          value={accentColor}
                          onValueChange={(value) =>
                            setAccentColor(value as string)
                          }
                        >
                          <SelectTrigger id="accent-color">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent align="end">
                            <SelectGroup>
                              {accents.map((accent) => (
                                <SelectItem
                                  key={accent.value}
                                  value={accent.value}
                                >
                                  {accent.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="responsive">
                        <FieldContent>
                          <FieldLabel htmlFor="spoken-language">
                            음성 언어
                          </FieldLabel>
                          <FieldDescription>
                            주로 쓰는 언어를 고르면 더 정확합니다. 목록에 없어도 자동 감지로 지원될 수 있습니다.
                          </FieldDescription>
                        </FieldContent>
                        <Select
                          items={spokenLanguages}
                          value={spokenLanguage}
                          onValueChange={(value) =>
                            setSpokenLanguage(value as string)
                          }
                        >
                          <SelectTrigger id="spoken-language">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent align="end">
                            <SelectGroup>
                              {spokenLanguages.map((language) => (
                                <SelectItem
                                  key={language.value}
                                  value={language.value}
                                >
                                  {language.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <FieldSeparator />
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="voice">음성</FieldLabel>
                        <Select
                          items={voices}
                          value={voice}
                          onValueChange={(value) => setVoice(value as string)}
                        >
                          <SelectTrigger id="voice">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent align="end">
                            <SelectGroup>
                              {voices.map((voice) => (
                                <SelectItem
                                  key={voice.value}
                                  value={voice.value}
                                >
                                  {voice.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </TabsContent>
                <TabsContent value="notifications">
                  <FieldGroup>
                    <FieldSet>
                      <FieldLabel>응답</FieldLabel>
                      <FieldDescription>
                        조사나 이미지 생성처럼 시간이 걸리는 응답이 끝나면 알림을 받습니다.
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        <Field orientation="horizontal">
                          <Checkbox id="push" defaultChecked disabled />
                          <FieldLabel htmlFor="push" className="font-normal">
                            푸시 알림
                          </FieldLabel>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                      <FieldLabel>할 일</FieldLabel>
                      <FieldDescription>
                        만든 작업에 업데이트가 있으면 알림을 받습니다. <a href="#">작업 관리</a>
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        <Field orientation="horizontal">
                          <Checkbox id="push-tasks" />
                          <FieldLabel
                            htmlFor="push-tasks"
                            className="font-normal"
                          >
                            푸시 알림
                          </FieldLabel>
                        </Field>
                        <Field orientation="horizontal">
                          <Checkbox id="email-tasks" />
                          <FieldLabel
                            htmlFor="email-tasks"
                            className="font-normal"
                          >
                            이메일 알림
                          </FieldLabel>
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </TabsContent>
                <TabsContent value="personalization">
                  <FieldGroup>
                    <Field orientation="responsive">
                      <FieldLabel htmlFor="nickname">별명</FieldLabel>
                      <InputGroup>
                        <InputGroupInput
                          id="nickname"
                          placeholder="친구"
                          className="@md/field-group:max-w-[200px]"
                        />
                        <InputGroupAddon align="inline-end">
                          <Tooltip>
                            <TooltipTrigger
                              render={<InputGroupButton size="icon-xs" />}
                            >
                              <InfoIcon
                              />
                            </TooltipTrigger>
                            <TooltipContent className="flex items-center gap-2">
                              채팅에서 사용자를 구분하는 데 씁니다. <Kbd>N</Kbd>
                            </TooltipContent>
                          </Tooltip>
                        </InputGroupAddon>
                      </InputGroup>
                    </Field>
                    <FieldSeparator />
                    <Field
                      orientation="responsive"
                      className="@md/field-group:flex-col @2xl/field-group:flex-row"
                    >
                      <FieldContent>
                        <FieldLabel htmlFor="about">추가 소개</FieldLabel>
                        <FieldDescription>
                          자신을 더 알려 주세요. 경험을 맞추는 데 사용합니다.
                        </FieldDescription>
                      </FieldContent>
                      <Textarea
                        id="about"
                        placeholder="소프트웨어 엔지니어입니다..."
                        className="min-h-[120px] @md/field-group:min-w-full @2xl/field-group:min-w-[300px]"
                      />
                    </Field>
                    <FieldSeparator />
                    <FieldLabel>
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldLabel htmlFor="customization">
                            맞춤 설정 사용
                          </FieldLabel>
                          <FieldDescription>
                            맞춤 설정을 켜서 대화를 더 개인화하세요.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="customization" defaultChecked />
                      </Field>
                    </FieldLabel>
                  </FieldGroup>
                </TabsContent>
                <TabsContent value="security">
                  <FieldGroup>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor="2fa">
                          다중 인증
                        </FieldLabel>
                        <FieldDescription>
                          계정을 지키려면 다중 인증을 켜세요. 인증 기기가 없으면 이메일로 받은 일회용 코드를 쓸 수 있습니다.
                        </FieldDescription>
                      </FieldContent>
                      <Switch id="2fa" />
                    </Field>
                    <FieldSeparator />
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>로그아웃</FieldTitle>
                        <FieldDescription>
                          이 기기에서 계정 로그아웃을 합니다.
                        </FieldDescription>
                      </FieldContent>
                      <Button variant="outline" size="sm">
                        로그아웃
                      </Button>
                    </Field>
                    <FieldSeparator />
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>모든 기기에서 로그아웃</FieldTitle>
                        <FieldDescription>
                          현재 세션을 포함해 모든 기기에서 로그아웃됩니다. 반영까지 최대 30분이 걸릴 수 있습니다.
                        </FieldDescription>
                      </FieldContent>
                      <Button variant="outline" size="sm">
                        모두 로그아웃
                      </Button>
                    </Field>
                  </FieldGroup>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
