import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Separator } from "@/components/ui/separator"

export default function SeparatorExample() {
  return (
    <ExampleWrapper>
      <SeparatorHorizontal />
      <SeparatorVertical />
      <SeparatorVerticalMenu />
      <SeparatorInList />
    </ExampleWrapper>
  )
}

function SeparatorHorizontal() {
  return (
    <Example title="가로">
      <div className="flex flex-col gap-4 text-sm style-lyra:text-xs/relaxed">
        <div className="flex flex-col gap-1">
          <div className="leading-none font-medium">shadcn/ui</div>
          <div className="text-muted-foreground">
            디자인 시스템의 기반
          </div>
        </div>
        <Separator />
        <div>
          원하는 대로 바꾸고 확장할 수 있는 컴포넌트 모음입니다.
        </div>
      </div>
    </Example>
  )
}

function SeparatorVertical() {
  return (
    <Example title="세로">
      <div className="flex h-5 items-center gap-4 text-sm style-lyra:text-xs/relaxed">
        <div>블로그</div>
        <Separator orientation="vertical" />
        <div>문서</div>
        <Separator orientation="vertical" />
        <div>출처</div>
      </div>
    </Example>
  )
}

function SeparatorVerticalMenu() {
  return (
    <Example title="세로 메뉴">
      <div className="flex items-center gap-2 text-sm md:gap-4 style-lyra:text-xs/relaxed">
        <div className="flex flex-col gap-1">
          <span className="font-medium">설정</span>
          <span className="text-xs text-muted-foreground">
            환경설정 관리
          </span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="font-medium">계정</span>
          <span className="text-xs text-muted-foreground">
            프로필과 보안
          </span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="font-medium">도움말</span>
          <span className="text-xs text-muted-foreground">지원과 문서</span>
        </div>
      </div>
    </Example>
  )
}

function SeparatorInList() {
  return (
    <Example title="목록 안">
      <div className="flex flex-col gap-2 text-sm style-lyra:text-xs/relaxed">
        <dl className="flex items-center justify-between">
          <dt>항목 1</dt>
          <dd className="text-muted-foreground">값 1</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>항목 2</dt>
          <dd className="text-muted-foreground">값 2</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>항목 3</dt>
          <dd className="text-muted-foreground">값 3</dd>
        </dl>
      </div>
    </Example>
  )
}
