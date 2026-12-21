import { Image } from "@/publish/catalog/next-shims"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { InboxIcon } from "lucide-react"

export default function ItemExample() {
  return (
    <ExampleWrapper>
      <DefaultVariantItems />
      <OutlineVariantItems />
      <MutedVariantItems />
      <DefaultVariantItemsSmall />
      <OutlineVariantItemsSmall />
      <MutedVariantItemsSmall />
      <DefaultVariantItemsExtraSmall />
      <OutlineVariantItemsExtraSmall />
      <MutedVariantItemsExtraSmall />
      <DefaultLinkItems />
      <OutlineLinkItems />
      <MutedLinkItems />
      <DefaultItemGroup />
      <OutlineItemGroup />
      <MutedItemGroup />
      <ItemSeparatorExample />
      <ItemHeaderExamples />
      <ItemFooterExamples />
      <ItemHeaderAndFooterExamples />
      <DefaultVariantItemsWithImage />
      <OutlineVariantItemsWithImage />
      <OutlineVariantItemsWithImageSmall />
      <OutlineVariantItemsWithImageExtraSmall />
      <MutedVariantItemsWithImage />
    </ExampleWrapper>
  )
}

function DefaultVariantItems() {
  return (
    <Example title="기본">
      <Item>
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItems() {
  return (
    <Example title="외곽선">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItems() {
  return (
    <Example title="흐리게">
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultVariantItemsSmall() {
  return (
    <Example title="작게">
      <Item size="sm">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item size="sm">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsSmall() {
  return (
    <Example title="외곽선 - 작게">
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsSmall() {
  return (
    <Example title="흐리게 - 작게">
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultVariantItemsExtraSmall() {
  return (
    <Example title="아주 작게">
      <Item size="xs">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item size="xs">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsExtraSmall() {
  return (
    <Example title="외곽선 - 아주 작게">
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsExtraSmall() {
  return (
    <Example title="흐리게 - 아주 작게">
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="xs">
        <ItemMedia variant="icon">
          <InboxIcon
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명, 버튼이 모두 있는 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="xs">
        <ItemContent>
          <ItemTitle>작업 여러 개</ItemTitle>
          <ItemDescription>
            작업 영역에 버튼이 여러 개인 항목입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            취소
          </Button>
          <Button size="sm">확인</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function DefaultLinkItems() {
  return (
    <Example title="asChild">
      <ItemGroup>
        <Item render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목만 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              제목과 설명이 있는 클릭 가능한 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              미디어, 제목, 설명이 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>작업이 있는 링크</ItemTitle>
            <ItemDescription>
              작업 버튼도 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              공유
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function OutlineLinkItems() {
  return (
    <Example title="외곽선 - 자식으로">
      <ItemGroup>
        <Item variant="outline" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목만 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="outline" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              제목과 설명이 있는 클릭 가능한 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="outline" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              미디어, 제목, 설명이 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>작업이 있는 링크</ItemTitle>
            <ItemDescription>
              작업 버튼도 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              공유
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function MutedLinkItems() {
  return (
    <Example title="흐리게 - 자식으로">
      <ItemGroup>
        <Item variant="muted" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목만 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="muted" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              제목과 설명이 있는 클릭 가능한 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="muted" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 (링크)</ItemTitle>
          </ItemContent>
        </Item>
        <Item variant="muted" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>미디어 + 제목 + 설명 (링크)</ItemTitle>
            <ItemDescription>
              미디어, 제목, 설명이 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="muted" render={<a href="#" />}>
          <ItemContent>
            <ItemTitle>작업이 있는 링크</ItemTitle>
            <ItemDescription>
              작업 버튼도 있는 링크 항목입니다.
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              공유
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function DefaultItemGroup() {
  return (
    <Example title="항목 그룹">
      <ItemGroup>
        <Item>
          <ItemContent>
            <ItemTitle>항목 1</ItemTitle>
            <ItemDescription>그룹의 첫 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>항목 2</ItemTitle>
            <ItemDescription>그룹의 두 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
        <Item>
          <ItemContent>
            <ItemTitle>항목 3</ItemTitle>
            <ItemDescription>그룹의 세 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function OutlineItemGroup() {
  return (
    <Example title="외곽선 - 항목 그룹">
      <ItemGroup>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>항목 1</ItemTitle>
            <ItemDescription>아이콘이 있는 첫 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>항목 2</ItemTitle>
            <ItemDescription>아이콘이 있는 두 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>항목 3</ItemTitle>
            <ItemDescription>아이콘이 있는 세 번째 항목입니다.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function MutedItemGroup() {
  return (
    <Example title="흐리게 - 항목 그룹">
      <ItemGroup>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>항목 1</ItemTitle>
            <ItemDescription>흐린 그룹의 첫 번째 항목입니다.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              작업
            </Button>
          </ItemActions>
        </Item>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>항목 2</ItemTitle>
            <ItemDescription>흐린 그룹의 두 번째 항목입니다.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              작업
            </Button>
          </ItemActions>
        </Item>
        <Item variant="muted">
          <ItemContent>
            <ItemTitle>항목 3</ItemTitle>
            <ItemDescription>흐린 그룹의 세 번째 항목입니다.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              작업
            </Button>
          </ItemActions>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function ItemSeparatorExample() {
  return (
    <Example title="항목 구분선">
      <ItemGroup>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>받은편지함</ItemTitle>
            <ItemDescription>받은 메시지를 모두 봅니다.</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>보냄</ItemTitle>
            <ItemDescription>보낸 메시지를 모두 봅니다.</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>임시보관</ItemTitle>
            <ItemDescription>임시 메시지를 모두 봅니다.</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline">
          <ItemMedia variant="icon">
            <InboxIcon
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>보관</ItemTitle>
            <ItemDescription>보관한 메시지를 봅니다.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Example>
  )
}

function ItemHeaderExamples() {
  return (
    <Example title="항목 머리글">
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">디자인 시스템</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>컴포넌트 라이브러리</ItemTitle>
          <ItemDescription>
            일관된 화면을 만들기 위한 재사용 컴포넌트 모음입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <span className="text-sm font-medium">마케팅</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>캠페인 분석</ItemTitle>
          <ItemDescription>
            모든 마케팅 채널의 성과와 참여율을 추적합니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemHeader>
          <span className="text-sm font-medium">엔지니어링</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>API 문서</ItemTitle>
          <ItemDescription>
            사용할 수 있는 엔드포인트와 인증 방법의 전체 참고 문서입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
    </Example>
  )
}

function ItemFooterExamples() {
  return (
    <Example title="항목 바닥글">
      <Item>
        <ItemContent>
          <ItemTitle>2024.10.01–2024.12.31 보고서</ItemTitle>
          <ItemDescription>
            4분기 매출, 비용, 성장 지표가 담긴 재무 요약입니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            2시간 전 업데이트
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>사용자 조사 결과</ItemTitle>
          <ItemDescription>
            다양한 사용자 50명 이상을 인터뷰하고 설문한 결과입니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            작성: 김서연
          </span>
        </ItemFooter>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>제품 로드맵</ItemTitle>
          <ItemDescription>
            앞으로 3개월 동안 예정된 기능과 개선입니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">댓글 12개</span>
        </ItemFooter>
      </Item>
    </Example>
  )
}

function ItemHeaderAndFooterExamples() {
  return (
    <Example title="항목 머리글 + 바닥글">
      <Item>
        <ItemHeader>
          <span className="text-sm font-medium">팀 프로젝트</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>웹사이트 재디자인</ItemTitle>
          <ItemDescription>
            현대적인 디자인과 더 나은 사용 경험으로 회사 웹사이트를 전면 개편합니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            5분 전 업데이트
          </span>
        </ItemFooter>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <span className="text-sm font-medium">고객 작업</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>모바일 앱 개발</ItemTitle>
          <ItemDescription>
            리액트 네이티브로 iOS와 안드로이드용 앱을 만듭니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            상태: 진행 중
          </span>
        </ItemFooter>
      </Item>
      <Item variant="muted">
        <ItemHeader>
          <span className="text-sm font-medium">문서</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>API 연동 가이드</ItemTitle>
          <ItemDescription>
            인증과 오류 처리를 포함해 외부 API를 연결하는 단계별 안내입니다.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-sm text-muted-foreground">
            분류: 기술 • 첨부 3개
          </span>
        </ItemFooter>
      </Item>
    </Example>
  )
}

function DefaultVariantItemsWithImage() {
  return (
    <Example title="기본 - 항목 이미지">
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          <ItemDescription>
            프로젝트 설정과 구성의 개요입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="문서"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
          <ItemDescription>메타데이터가 표시된 문서입니다.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item>
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="파일"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
          <ItemDescription>
            이미지, 제목, 설명, 작업 버튼이 있는 파일입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImage() {
  return (
    <Example title="외곽선 - 항목 이미지">
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          <ItemDescription>
            프로젝트 설정과 구성의 개요입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="문서"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
          <ItemDescription>메타데이터가 표시된 문서입니다.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="파일"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
          <ItemDescription>
            이미지, 제목, 설명, 작업 버튼이 있는 파일입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImageSmall() {
  return (
    <Example title="외곽선 - 항목 이미지 - 작게">
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          <ItemDescription>
            프로젝트 설정과 구성의 개요입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="문서"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
          <ItemDescription>메타데이터가 표시된 문서입니다.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="파일"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
          <ItemDescription>
            이미지, 제목, 설명, 작업 버튼이 있는 파일입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function OutlineVariantItemsWithImageExtraSmall() {
  return (
    <Example title="외곽선 - 항목 이미지 - 아주 작게">
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="문서"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="파일"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}

function MutedVariantItemsWithImage() {
  return (
    <Example title="흐리게 - 항목 이미지">
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Project"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          <ItemDescription>
            프로젝트 설정과 구성의 개요입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/Document"
            alt="문서"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
          <ItemDescription>메타데이터가 표시된 문서입니다.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="image">
          <Image
            src="https://avatar.vercel.sh/File"
            alt="파일"
            width={40}
            height={40}
            className="object-cover grayscale"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
          <ItemDescription>
            이미지, 제목, 설명, 작업 버튼이 있는 파일입니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </Example>
  )
}
