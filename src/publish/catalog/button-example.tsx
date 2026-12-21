import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button, buttonVariants } from "@/components/ui/button"
import { ArrowRightIcon, ArrowLeftCircleIcon } from "lucide-react"

export default function ButtonExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1 2xl:grid-cols-1">
      <ButtonVariantsAndSizes />
      <ButtonIconRight />
      <ButtonIconLeft />
      <ButtonIconOnly />
      <ButtonInvalidStates />
      <ButtonExamples />
    </ExampleWrapper>
  )
}

function ButtonVariantsAndSizes() {
  return (
    <Example title="변형과 크기">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">기본</Button>
        <Button size="xs" variant="secondary">
          보조
        </Button>
        <Button size="xs" variant="outline">
          외곽선
        </Button>
        <Button size="xs" variant="ghost">
          고스트
        </Button>
        <Button size="xs" variant="destructive">
          삭제
        </Button>
        <Button size="xs" variant="link">
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">기본</Button>
        <Button size="sm" variant="secondary">
          보조
        </Button>
        <Button size="sm" variant="outline">
          외곽선
        </Button>
        <Button size="sm" variant="ghost">
          고스트
        </Button>
        <Button size="sm" variant="destructive">
          삭제
        </Button>
        <Button size="sm" variant="link">
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
        <Button variant="link">링크</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg">기본</Button>
        <Button size="lg" variant="secondary">
          보조
        </Button>
        <Button size="lg" variant="outline">
          외곽선
        </Button>
        <Button size="lg" variant="ghost">
          고스트
        </Button>
        <Button size="lg" variant="destructive">
          삭제
        </Button>
        <Button size="lg" variant="link">
          링크
        </Button>
      </div>
    </Example>
  )
}

function ButtonIconRight() {
  return (
    <Example title="오른쪽 아이콘">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">
          기본 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="xs" variant="secondary">
          보조 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="xs" variant="outline">
          외곽선 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="xs" variant="ghost">
          고스트 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="xs" variant="destructive">
          삭제 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="xs" variant="link">
          링크 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">
          기본
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="sm" variant="secondary">
          보조 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="sm" variant="outline">
          외곽선 
          <ArrowRightIcon
          />
        </Button>
        <Button size="sm" variant="ghost">
          고스트 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="sm" variant="destructive">
          삭제 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="sm" variant="link">
          링크 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button>
          기본 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="secondary">
          보조 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="outline">
          외곽선 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="ghost">
          고스트 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="destructive">
          삭제 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="link">
          링크 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg">
          기본 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant="secondary">
          보조 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant="outline">
          외곽선 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant="ghost">
          고스트 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant="destructive">
          삭제 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant="link">
          링크 
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>
    </Example>
  )
}

function ButtonIconLeft() {
  return (
    <Example title="왼쪽 아이콘">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          기본
        </Button>
        <Button size="xs" variant="secondary">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          보조
        </Button>
        <Button size="xs" variant="outline">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          외곽선
        </Button>
        <Button size="xs" variant="ghost">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          고스트
        </Button>
        <Button size="xs" variant="destructive">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          삭제
        </Button>
        <Button size="xs" variant="link">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          기본
        </Button>
        <Button size="sm" variant="secondary">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          보조
        </Button>
        <Button size="sm" variant="outline">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          외곽선
        </Button>
        <Button size="sm" variant="ghost">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          고스트
        </Button>
        <Button size="sm" variant="destructive">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          삭제
        </Button>
        <Button size="sm" variant="link">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button>
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          기본
        </Button>
        <Button variant="secondary">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          보조
        </Button>
        <Button variant="outline">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          외곽선
        </Button>
        <Button variant="ghost">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          고스트
        </Button>
        <Button variant="destructive">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          삭제
        </Button>
        <Button variant="link">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          기본
        </Button>
        <Button size="lg" variant="secondary">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          보조
        </Button>
        <Button size="lg" variant="outline">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          외곽선
        </Button>
        <Button size="lg" variant="ghost">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          고스트
        </Button>
        <Button size="lg" variant="destructive">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          삭제
        </Button>
        <Button size="lg" variant="link">
          <ArrowLeftCircleIcon data-icon="inline-start" />{" "}
          링크
        </Button>
      </div>
    </Example>
  )
}

function ButtonIconOnly() {
  return (
    <Example title="아이콘만">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon-xs">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-xs" variant="secondary">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-xs" variant="outline">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-xs" variant="ghost">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-xs" variant="destructive">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-xs" variant="link">
          <ArrowRightIcon
          />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon-sm">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-sm" variant="secondary">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-sm" variant="outline">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-sm" variant="ghost">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-sm" variant="destructive">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-sm" variant="link">
          <ArrowRightIcon
          />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon" variant="secondary">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon" variant="outline">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon" variant="ghost">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon" variant="destructive">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon" variant="link">
          <ArrowRightIcon
          />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="icon-lg">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-lg" variant="secondary">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-lg" variant="outline">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-lg" variant="ghost">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-lg" variant="destructive">
          <ArrowRightIcon
          />
        </Button>
        <Button size="icon-lg" variant="link">
          <ArrowRightIcon
          />
        </Button>
      </div>
    </Example>
  )
}

function ButtonExamples() {
  return (
    <Example title="예제">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline">취소</Button>
          <Button>
            제출 
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="destructive">삭제</Button>
          <Button size="icon">
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
        <a href="#" className={buttonVariants()}>
          링크
        </a>
      </div>
    </Example>
  )
}

function ButtonInvalidStates() {
  return (
    <Example title="오류 상태">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" aria-invalid="true">
          기본
        </Button>
        <Button size="xs" variant="secondary" aria-invalid="true">
          보조
        </Button>
        <Button size="xs" variant="outline" aria-invalid="true">
          외곽선
        </Button>
        <Button size="xs" variant="ghost" aria-invalid="true">
          고스트
        </Button>
        <Button size="xs" variant="destructive" aria-invalid="true">
          삭제
        </Button>
        <Button size="xs" variant="link" aria-invalid="true">
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" aria-invalid="true">
          기본
        </Button>
        <Button size="sm" variant="secondary" aria-invalid="true">
          보조
        </Button>
        <Button size="sm" variant="outline" aria-invalid="true">
          외곽선
        </Button>
        <Button size="sm" variant="ghost" aria-invalid="true">
          고스트
        </Button>
        <Button size="sm" variant="destructive" aria-invalid="true">
          삭제
        </Button>
        <Button size="sm" variant="link" aria-invalid="true">
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button aria-invalid="true">기본</Button>
        <Button variant="secondary" aria-invalid="true">
          보조
        </Button>
        <Button variant="outline" aria-invalid="true">
          외곽선
        </Button>
        <Button variant="ghost" aria-invalid="true">
          고스트
        </Button>
        <Button variant="destructive" aria-invalid="true">
          삭제
        </Button>
        <Button variant="link" aria-invalid="true">
          링크
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg" aria-invalid="true">
          기본
        </Button>
        <Button size="lg" variant="secondary" aria-invalid="true">
          보조
        </Button>
        <Button size="lg" variant="outline" aria-invalid="true">
          외곽선
        </Button>
        <Button size="lg" variant="ghost" aria-invalid="true">
          고스트
        </Button>
        <Button size="lg" variant="destructive" aria-invalid="true">
          삭제
        </Button>
        <Button size="lg" variant="link" aria-invalid="true">
          링크
        </Button>
      </div>
    </Example>
  )
}
