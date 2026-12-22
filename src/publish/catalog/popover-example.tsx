import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function PopoverExample() {
  return (
    <ExampleWrapper>
      <PopoverBasic />
      <PopoverSides />
      <PopoverWithForm />
      <PopoverAlignments />
      <PopoverInDialog />
      <PopoverNested />
      <PopoverRtl />
    </ExampleWrapper>
  )
}

function PopoverBasic() {
  return (
    <Example title="기본">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" className="w-fit" />}>
          팝오버 열기
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>크기</PopoverTitle>
            <PopoverDescription>
              레이어 크기를 설정하세요.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </Example>
  )
}

function PopoverSides() {
  return (
    <Example title="방향">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {(["inline-start", "left", "top"] as const).map((side) => (
            <Popover key={side}>
              <PopoverTrigger
                render={
                  <Button variant="outline" className="w-fit capitalize" />
                }
              >
                {{
                  "inline-start": "인라인 시작",
                  left: "왼쪽",
                  top: "위",
                }[side]}
              </PopoverTrigger>
              <PopoverContent side={side} className="w-40">
                <p>
                  {{
                    "inline-start": "인라인 시작",
                    left: "왼쪽",
                    top: "위",
                  }[side]}{" "}
                  팝오버
                </p>
              </PopoverContent>
            </Popover>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(["bottom", "right", "inline-end"] as const).map((side) => (
            <Popover key={side}>
              <PopoverTrigger
                render={
                  <Button variant="outline" className="w-fit capitalize" />
                }
              >
                {{
                  bottom: "아래",
                  right: "오른쪽",
                  "inline-end": "인라인 끝",
                }[side]}
              </PopoverTrigger>
              <PopoverContent side={side} className="w-40">
                <p>
                  {{
                    bottom: "아래",
                    right: "오른쪽",
                    "inline-end": "인라인 끝",
                  }[side]}{" "}
                  팝오버
                </p>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </div>
    </Example>
  )
}

function PopoverWithForm() {
  return (
    <Example title="양식 포함">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          팝오버 열기
        </PopoverTrigger>
        <PopoverContent className="w-64" align="start">
          <PopoverHeader>
            <PopoverTitle>크기</PopoverTitle>
            <PopoverDescription>
              레이어 크기를 설정하세요.
            </PopoverDescription>
          </PopoverHeader>
          <FieldGroup className="gap-4">
            <Field orientation="horizontal">
              <FieldLabel htmlFor="width" className="w-1/2">
                너비
              </FieldLabel>
              <Input id="width" defaultValue="100%" />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="height" className="w-1/2">
                높이
              </FieldLabel>
              <Input id="height" defaultValue="25px" />
            </Field>
          </FieldGroup>
        </PopoverContent>
      </Popover>
    </Example>
  )
}

function PopoverAlignments() {
  return (
    <Example title="정렬">
      <div className="flex gap-6">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            시작
          </PopoverTrigger>
          <PopoverContent align="start" className="w-40">
            시작 정렬
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            가운데
          </PopoverTrigger>
          <PopoverContent align="center" className="w-40">
            가운데 정렬
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>
            끝
          </PopoverTrigger>
          <PopoverContent align="end" className="w-40">
            끝 정렬
          </PopoverContent>
        </Popover>
      </div>
    </Example>
  )
}

function PopoverNested() {
  return (
    <Example title="중첩">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" className="w-fit" />}>
          팝오버 열기
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <PopoverHeader>
            <PopoverTitle>레이어</PopoverTitle>
            <PopoverDescription>
              아래에서 세부 팝오버를 열 수 있습니다.
            </PopoverDescription>
          </PopoverHeader>
          <Popover>
            <PopoverTrigger render={<Button size="sm" />}>
              세부 설정
            </PopoverTrigger>
            <PopoverContent align="start" className="w-56">
              <PopoverHeader>
                <PopoverTitle>세부 설정</PopoverTitle>
                <PopoverDescription>
                  중첩된 팝오버입니다.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </PopoverContent>
      </Popover>
    </Example>
  )
}

function PopoverInDialog() {
  return (
    <Example title="대화상자 안">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>팝오버 예제</DialogTitle>
            <DialogDescription>
              아래 버튼을 누르면 팝오버가 나옵니다.
            </DialogDescription>
          </DialogHeader>
          <Popover>
            <PopoverTrigger
              render={<Button variant="outline" className="w-fit" />}
            >
              팝오버 열기
            </PopoverTrigger>
            <PopoverContent align="start">
              <PopoverHeader>
                <PopoverTitle>대화상자 안의 팝오버</PopoverTitle>
                <PopoverDescription>
                  이 팝오버는 대화상자 안에 있습니다. 버튼을 눌러 여세요.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function PopoverRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" className="w-fit" />}>
            فتح الطبقة
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>الحجم</PopoverTitle>
              <PopoverDescription>
                اضبط أبعاد الطبقة.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </DirectionProvider>
    </Example>
  )
}
