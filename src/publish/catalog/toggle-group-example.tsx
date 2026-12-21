import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
import { BoldIcon, ItalicIcon, UnderlineIcon, StarIcon, HeartIcon, BookmarkIcon, ArrowDownIcon, ArrowUpIcon, TrendingUpIcon } from "lucide-react"

export default function ToggleGroupExample() {
  return (
    <ExampleWrapper>
      <ToggleGroupBasic />
      <ToggleGroupOutline />
      <ToggleGroupOutlineWithIcons />
      <ToggleGroupSizes />
      <ToggleGroupSpacing />
      <ToggleGroupWithIcons />
      <ToggleGroupFilter />
      <ToggleGroupDateRange />
      <ToggleGroupSort />
      <ToggleGroupWithInputAndSelect />
      <ToggleGroupVertical />
      <ToggleGroupVerticalOutline />
      <ToggleGroupVerticalOutlineWithIcons />
      <ToggleGroupVerticalWithSpacing />
      <ToggleGroupFontWeightSelector />
    </ExampleWrapper>
  )
}

function ToggleGroupBasic() {
  return (
    <Example title="기본">
      <ToggleGroup multiple spacing={1}>
        <ToggleGroupItem value="bold" aria-label="bold 전환">
          <BoldIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="italic 전환">
          <ItalicIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="underline 전환">
          <UnderlineIcon
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupOutline() {
  return (
    <Example title="외곽선">
      <ToggleGroup variant="outline" defaultValue={["all"]}>
        <ToggleGroupItem value="all" aria-label="all 전환">
          전체
        </ToggleGroupItem>
        <ToggleGroupItem value="missed" aria-label="missed 전환">
          놓침
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupOutlineWithIcons() {
  return (
    <Example title="아이콘 있는 외곽선">
      <ToggleGroup variant="outline" multiple size="sm">
        <ToggleGroupItem value="bold" aria-label="bold 전환">
          <BoldIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="italic 전환">
          <ItalicIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="underline 전환">
          <UnderlineIcon
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupSizes() {
  return (
    <Example title="크기">
      <div className="flex flex-col gap-4">
        <ToggleGroup size="sm" defaultValue={["top"]} variant="outline">
          <ToggleGroupItem value="top" aria-label="top 전환">
            위
          </ToggleGroupItem>
          <ToggleGroupItem value="bottom" aria-label="bottom 전환">
            아래
          </ToggleGroupItem>
          <ToggleGroupItem value="left" aria-label="left 전환">
            왼쪽
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="right 전환">
            오른쪽
          </ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup defaultValue={["top"]} variant="outline">
          <ToggleGroupItem value="top" aria-label="top 전환">
            위
          </ToggleGroupItem>
          <ToggleGroupItem value="bottom" aria-label="bottom 전환">
            아래
          </ToggleGroupItem>
          <ToggleGroupItem value="left" aria-label="left 전환">
            왼쪽
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="right 전환">
            오른쪽
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </Example>
  )
}

function ToggleGroupSpacing() {
  return (
    <Example title="간격 포함">
      <ToggleGroup size="sm" defaultValue={["top"]} spacing={2}>
        <ToggleGroupItem value="top" aria-label="top 전환">
          위
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label="bottom 전환">
          아래
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label="left 전환">
          왼쪽
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="right 전환">
          오른쪽
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupWithIcons() {
  return (
    <Example title="아이콘 포함">
      <ToggleGroup multiple variant="outline" spacing={2} size="sm">
        <ToggleGroupItem
          value="star"
          aria-label="star 전환"
          className="aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground aria-pressed:*:[svg]:stroke-foreground"
        >
          <StarIcon
          />
          별
        </ToggleGroupItem>
        <ToggleGroupItem
          value="heart"
          aria-label="heart 전환"
          className="aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground aria-pressed:*:[svg]:stroke-foreground"
        >
          <HeartIcon
          />
          하트
        </ToggleGroupItem>
        <ToggleGroupItem
          value="bookmark"
          aria-label="bookmark 전환"
          className="aria-pressed:bg-transparent aria-pressed:*:[svg]:fill-foreground aria-pressed:*:[svg]:stroke-foreground"
        >
          <BookmarkIcon
          />
          북마크
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupFilter() {
  return (
    <Example title="필터">
      <ToggleGroup defaultValue={["all"]} variant="outline" size="sm">
        <ToggleGroupItem value="all" aria-label="전체">
          전체
        </ToggleGroupItem>
        <ToggleGroupItem value="active" aria-label="활성">
          활성
        </ToggleGroupItem>
        <ToggleGroupItem value="completed" aria-label="완료됨">
          완료됨
        </ToggleGroupItem>
        <ToggleGroupItem value="archived" aria-label="보관됨">
          보관됨
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupDateRange() {
  return (
    <Example title="날짜 범위">
      <ToggleGroup
        defaultValue={["today"]}
        variant="outline"
        size="sm"
        spacing={2}
      >
        <ToggleGroupItem value="today" aria-label="오늘">
          오늘
        </ToggleGroupItem>
        <ToggleGroupItem value="week" aria-label="이번 주">
          이번 주
        </ToggleGroupItem>
        <ToggleGroupItem value="month" aria-label="이번 달">
          이번 달
        </ToggleGroupItem>
        <ToggleGroupItem value="year" aria-label="올해">
          올해
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupSort() {
  return (
    <Example title="정렬">
      <ToggleGroup defaultValue={["newest"]} variant="outline" size="sm">
        <ToggleGroupItem value="newest" aria-label="최신">
          <ArrowDownIcon
          />
          최신
        </ToggleGroupItem>
        <ToggleGroupItem value="oldest" aria-label="오래된순">
          <ArrowUpIcon
          />
          오래된순
        </ToggleGroupItem>
        <ToggleGroupItem value="popular" aria-label="인기">
          <TrendingUpIcon
          />
          인기
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupWithInputAndSelect() {
  const items = [
    { label: "전체", value: "all" },
    { label: "활성", value: "active" },
    { label: "보관됨", value: "archived" },
  ]
  return (
    <Example title="입력과 선택 포함">
      <div className="flex items-center gap-2">
        <Input type="search" placeholder="검색..." className="flex-1" />
        <Select items={items} defaultValue={items[0]}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <ToggleGroup defaultValue={["grid"]} variant="outline">
          <ToggleGroupItem value="grid" aria-label="격자 보기">
            격자
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="목록 보기">
            목록
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </Example>
  )
}

function ToggleGroupVertical() {
  return (
    <Example title="세로">
      <ToggleGroup multiple orientation="vertical" spacing={1}>
        <ToggleGroupItem value="bold" aria-label="bold 전환">
          <BoldIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="italic 전환">
          <ItalicIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="underline 전환">
          <UnderlineIcon
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupVerticalOutline() {
  return (
    <Example title="세로 외곽선">
      <ToggleGroup
        variant="outline"
        defaultValue={["all"]}
        orientation="vertical"
        size="sm"
      >
        <ToggleGroupItem value="all" aria-label="all 전환">
          전체
        </ToggleGroupItem>
        <ToggleGroupItem value="active" aria-label="active 전환">
          활성
        </ToggleGroupItem>
        <ToggleGroupItem value="completed" aria-label="completed 전환">
          완료됨
        </ToggleGroupItem>
        <ToggleGroupItem value="archived" aria-label="archived 전환">
          보관됨
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupVerticalOutlineWithIcons() {
  return (
    <Example title="아이콘 있는 세로 외곽선">
      <ToggleGroup variant="outline" multiple orientation="vertical" size="sm">
        <ToggleGroupItem value="bold" aria-label="bold 전환">
          <BoldIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="italic 전환">
          <ItalicIcon
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="underline 전환">
          <UnderlineIcon
          />
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}

function ToggleGroupFontWeightSelector() {
  const [fontWeight, setFontWeight] = React.useState("normal")
  return (
    <Example title="글자 두께 선택">
      <Field>
        <FieldLabel>글자 두께</FieldLabel>
        <ToggleGroup
          value={[fontWeight]}
          onValueChange={(value) => setFontWeight(value[0])}
          variant="outline"
          spacing={2}
          size="lg"
        >
          <ToggleGroupItem
            value="light"
            aria-label="라이트"
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-light">Aa</span>
            <span className="text-xs text-muted-foreground">라이트</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="normal"
            aria-label="보통"
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-normal">Aa</span>
            <span className="text-xs text-muted-foreground">보통</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="medium"
            aria-label="보통"
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-medium">Aa</span>
            <span className="text-xs text-muted-foreground">보통</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            value="bold"
            aria-label="굵게"
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className="text-2xl leading-none font-bold">Aa</span>
            <span className="text-xs text-muted-foreground">굵게</span>
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>
          Use{" "}
          <code className="rounded-md bg-muted px-1 py-0.5 font-mono">
            font-{fontWeight}
          </code>{" "}
          to set the font weight.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function ToggleGroupVerticalWithSpacing() {
  return (
    <Example title="간격 있는 세로">
      <ToggleGroup
        size="sm"
        defaultValue={["top"]}
        orientation="vertical"
        spacing={1}
      >
        <ToggleGroupItem value="top" aria-label="top 전환">
          위
        </ToggleGroupItem>
        <ToggleGroupItem value="bottom" aria-label="bottom 전환">
          아래
        </ToggleGroupItem>
        <ToggleGroupItem value="left" aria-label="left 전환">
          왼쪽
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="right 전환">
          오른쪽
        </ToggleGroupItem>
      </ToggleGroup>
    </Example>
  )
}
