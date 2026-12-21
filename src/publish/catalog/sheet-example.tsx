import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetExample() {
  return (
    <ExampleWrapper>
      <SheetWithForm />
      <SheetNoCloseButton />
      <SheetWithSides />
      <SheetSimple />
    </ExampleWrapper>
  )
}

function SheetWithForm() {
  return (
    <Example title="양식 포함">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>열기</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>프로필 편집</SheetTitle>
            <SheetDescription>
              여기서 프로필을 수정하세요. 끝나면 저장을 누르세요.
            </SheetDescription>
          </SheetHeader>
          <div className="style-vega:px-4 style-nova:px-4 style-lyra:px-4 style-maia:px-6 style-mira:px-6 style-luma:px-6 style-rhea:px-6">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="sheet-demo-name">이름</FieldLabel>
                <Input id="sheet-demo-name" defaultValue="페드로" />
              </Field>
              <Field>
                <FieldLabel htmlFor="sheet-demo-username">사용자 이름</FieldLabel>
                <Input id="sheet-demo-username" defaultValue="@peduarte" />
              </Field>
            </FieldGroup>
          </div>
          <SheetFooter>
            <Button type="submit">변경 내용 저장</Button>
            <SheetClose render={<Button variant="outline" />}>닫기</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </Example>
  )
}

function SheetNoCloseButton() {
  return (
    <Example title="닫기 버튼 없음">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          닫기 버튼 없음
        </SheetTrigger>
        <SheetContent showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>닫기 버튼 없음</SheetTitle>
            <SheetDescription>
              이 시트에는 오른쪽 위 닫기 버튼이 없습니다. 아래 버튼으로만 닫을 수 있습니다.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </Example>
  )
}

function SheetSimple() {
  return (
    <Example title="간단">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          안내 열기
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>안내</SheetTitle>
            <SheetDescription>
              시트는 화면 가장자리에서 보조 내용을 보여 줍니다.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </Example>
  )
}

const SHEET_SIDES = ["top", "right", "bottom", "left"] as const

function SheetWithSides() {
  return (
    <Example title="방향">
      <div className="flex flex-wrap gap-2">
        {SHEET_SIDES.map((side) => (
          <Sheet key={side}>
            <SheetTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {side}
            </SheetTrigger>
            <SheetContent
              side={side}
              className="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]"
            >
              <SheetHeader>
                <SheetTitle>프로필 편집</SheetTitle>
                <SheetDescription>
                  여기서 프로필을 수정하세요. 끝나면 저장을 누르세요.
                </SheetDescription>
              </SheetHeader>
              <div className="no-scrollbar overflow-y-auto style-vega:px-4 style-nova:px-4 style-lyra:px-4 style-maia:px-6 style-mira:px-6 style-luma:px-6 style-rhea:px-6">
                {Array.from({ length: 10 }).map((_, index) => (
                  <p
                    key={index}
                    className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                  >
                    샘플 대시보드는 화면 너비에 맞춰 카드와 메뉴를 배치합니다.
                    이 문단은 내용이 길어졌을 때 시트가 어떻게 스크롤되는지
                    확인하기 위한 예시입니다. 제목과 버튼은 한글로 두고,
                    본문은 실제 문서처럼 여러 줄로 이어집니다.
                  </p>
                ))}
              </div>
              <SheetFooter>
                <Button type="submit">변경 내용 저장</Button>
                <SheetClose render={<Button variant="outline" />}>
                  취소
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    </Example>
  )
}
