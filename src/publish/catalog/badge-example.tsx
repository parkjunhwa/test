import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { BadgeCheck, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

export default function BadgeExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1">
      <BadgeVariants />
      <BadgeWithIconLeft />
      <BadgeWithIconRight />
      <BadgeWithSpinner />
      <BadgeAsLink />
      <BadgeLongText />
      <BadgeCustomColors />
    </ExampleWrapper>
  )
}

function BadgeVariants() {
  return (
    <Example title="변형">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge>기본</Badge>
        <Badge variant="secondary">보조</Badge>
        <Badge variant="destructive">삭제</Badge>
        <Badge variant="outline">외곽선</Badge>
        <Badge variant="ghost">고스트</Badge>
        <Badge variant="link">링크</Badge>
      </div>
    </Example>
  )
}

function BadgeWithIconLeft() {
  return (
    <Example title="왼쪽 아이콘" className="max-w-fit">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge>
          <BadgeCheck data-icon="inline-start" />
          기본
        </Badge>
        <Badge variant="secondary">
          <BadgeCheck data-icon="inline-start" />
          보조
        </Badge>
        <Badge variant="destructive">
          <BadgeCheck data-icon="inline-start" />
          삭제
        </Badge>
        <Badge variant="outline">
          <BadgeCheck data-icon="inline-start" />
          외곽선
        </Badge>
        <Badge variant="ghost">
          <BadgeCheck data-icon="inline-start" />
          고스트
        </Badge>
        <Badge variant="link">
          <BadgeCheck data-icon="inline-start" />
          링크
        </Badge>
      </div>
    </Example>
  )
}

function BadgeWithIconRight() {
  return (
    <Example title="오른쪽 아이콘" className="max-w-fit">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge>
          기본
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="secondary">
          보조
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="destructive">
          삭제
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="outline">
          외곽선
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="ghost">
          고스트
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="link">
          링크
          <ArrowRightIcon data-icon="inline-end" />
        </Badge>
      </div>
    </Example>
  )
}

function BadgeWithSpinner() {
  return (
    <Example title="스피너 포함" className="max-w-fit">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge>
          <Spinner data-icon="inline-start" />
          기본
        </Badge>
        <Badge variant="secondary">
          <Spinner data-icon="inline-start" />
          보조
        </Badge>
        <Badge variant="destructive">
          <Spinner data-icon="inline-start" />
          삭제
        </Badge>
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          외곽선
        </Badge>
        <Badge variant="ghost">
          <Spinner data-icon="inline-start" />
          고스트
        </Badge>
        <Badge variant="link">
          <Spinner data-icon="inline-start" />
          링크
        </Badge>
      </div>
    </Example>
  )
}

function BadgeAsLink() {
  return (
    <Example title="자식으로 렌더">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge
          render={
            <a href="#">
              링크 
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          }
        />
        <Badge
          variant="secondary"
          render={
            <a href="#">
              링크 
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          }
        />
        <Badge
          variant="destructive"
          render={
            <a href="#">
              링크 
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          }
        />
        <Badge
          variant="ghost"
          render={
            <a href="#">
              링크 
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          }
        />
      </div>
    </Example>
  )
}

function BadgeLongText() {
  return (
    <Example title="긴 텍스트">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge variant="secondary">
          줄바꿈을 보기 위한 긴 텍스트 배지입니다
        </Badge>
      </div>
    </Example>
  )
}

function BadgeCustomColors() {
  return (
    <Example title="사용자 색" className="max-w-fit">
      <div className="flex flex-wrap gap-2 style-sera:gap-6">
        <Badge className="bg-blue-600 text-blue-50 dark:bg-blue-600 dark:text-blue-50">
          파랑
        </Badge>
        <Badge className="bg-green-600 text-green-50 dark:bg-green-600 dark:text-green-50">
          초록
        </Badge>
        <Badge className="bg-sky-600 text-sky-50 dark:bg-sky-600 dark:text-sky-50">
          하늘
        </Badge>
        <Badge className="bg-purple-600 text-purple-50 dark:bg-purple-600 dark:text-purple-50">
          보라
        </Badge>
        <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          파랑
        </Badge>
        <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
          초록
        </Badge>
        <Badge className="bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          하늘
        </Badge>
        <Badge className="bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
          보라
        </Badge>
        <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
          빨강
        </Badge>
      </div>
    </Example>
  )
}
