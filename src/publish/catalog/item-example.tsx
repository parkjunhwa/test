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
      <DefaultVariantItemsSizeCompare />
      <OutlineVariantItemsSizeCompare />
      <MutedVariantItemsSizeCompare />
      <LinkItemsCompare />
      <ItemGroupCompare />
      <ItemSeparatorExample />
      <ItemHeaderFooterCompare />
      <ImageItemsCompare />
      <OutlineVariantItemsWithImageSizeCompare />
    </ExampleWrapper>
  )
}

function ItemSizeSamples({
  variant,
  size = "default",
}: {
  variant?: "outline" | "muted"
  size?: "default" | "sm" | "xs"
}) {
  const actionSize = size === "default" ? undefined : "sm"

  return (
    <>
      <Item variant={variant} size={size}>
        <ItemContent>
          <ItemTitle>제목만</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant={variant} size={size}>
        <ItemContent>
          <ItemTitle>제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size={actionSize}>
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant={variant} size={size}>
        <ItemContent>
          <ItemTitle>제목 + 설명</ItemTitle>
          <ItemDescription>
            추가 맥락을 알려 주는 설명입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant={variant} size={size}>
        <ItemContent>
          <ItemTitle>제목 + 설명 + 버튼</ItemTitle>
          <ItemDescription>
            이 항목에는 제목, 설명, 작업 버튼이 있습니다.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size={actionSize}>
            작업
          </Button>
        </ItemActions>
      </Item>
      <Item variant={variant} size={size}>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant={variant} size={size}>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 버튼</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Button size="sm">작업</Button>
        </ItemActions>
      </Item>
      <Item variant={variant} size={size}>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명</ItemTitle>
          <ItemDescription>
            이 항목에는 미디어, 제목, 설명이 있습니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant={variant} size={size}>
        <ItemMedia variant="icon">
          <InboxIcon />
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
      <Item variant={variant} size={size}>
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
    </>
  )
}

function ItemSizeCompare({
  title,
  variant,
}: {
  title: string
  variant?: "outline" | "muted"
}) {
  return (
    <Example title={title}>
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <ItemSizeSamples variant={variant} size="default" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <ItemSizeSamples variant={variant} size="sm" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">아주 작게</p>
          <ItemSizeSamples variant={variant} size="xs" />
        </div>
      </div>
    </Example>
  )
}

function DefaultVariantItemsSizeCompare() {
  return <ItemSizeCompare title="기본" />
}

function OutlineVariantItemsSizeCompare() {
  return <ItemSizeCompare title="외곽선" variant="outline" />
}

function MutedVariantItemsSizeCompare() {
  return <ItemSizeCompare title="흐리게" variant="muted" />
}

function LinkItemSamples({ variant }: { variant?: "outline" | "muted" }) {
  return (
    <ItemGroup>
      <Item variant={variant} render={<a href="#" />}>
        <ItemContent>
          <ItemTitle>제목만 (링크)</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant={variant} render={<a href="#" />}>
        <ItemContent>
          <ItemTitle>제목 + 설명 (링크)</ItemTitle>
          <ItemDescription>
            제목과 설명이 있는 클릭 가능한 항목입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant={variant} render={<a href="#" />}>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 (링크)</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant={variant} render={<a href="#" />}>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>미디어 + 제목 + 설명 (링크)</ItemTitle>
          <ItemDescription>
            미디어, 제목, 설명이 있는 링크 항목입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant={variant} render={<a href="#" />}>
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
  )
}

function LinkItemsCompare() {
  return (
    <Example title="자식으로 렌더">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <LinkItemSamples />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">외곽선</p>
          <LinkItemSamples variant="outline" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">흐리게</p>
          <LinkItemSamples variant="muted" />
        </div>
      </div>
    </Example>
  )
}

function ItemGroupCompare() {
  return (
    <Example title="항목 그룹">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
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
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">외곽선</p>
          <ItemGroup>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <InboxIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>항목 1</ItemTitle>
                <ItemDescription>아이콘이 있는 첫 번째 항목입니다.</ItemDescription>
              </ItemContent>
            </Item>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <InboxIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>항목 2</ItemTitle>
                <ItemDescription>아이콘이 있는 두 번째 항목입니다.</ItemDescription>
              </ItemContent>
            </Item>
            <Item variant="outline">
              <ItemMedia variant="icon">
                <InboxIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>항목 3</ItemTitle>
                <ItemDescription>아이콘이 있는 세 번째 항목입니다.</ItemDescription>
              </ItemContent>
            </Item>
          </ItemGroup>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">흐리게</p>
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
        </div>
      </div>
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
        <ItemSeparator className="my-0" />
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
        <ItemSeparator className="my-0" />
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
        <ItemSeparator className="my-0" />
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

function ItemHeaderFooterSamples({
  variant,
}: {
  variant?: "outline" | "muted"
}) {
  return (
    <>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="text-sm font-medium text-muted-foreground">머리글</p>
        <Item variant={variant}>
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
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="text-sm font-medium text-muted-foreground">바닥글</p>
        <Item variant={variant}>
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
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="text-sm font-medium text-muted-foreground">
          머리글 + 바닥글
        </p>
        <Item variant={variant}>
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
      </div>
    </>
  )
}

function ItemHeaderFooterCompare() {
  return (
    <Example title="항목 머리글 · 바닥글">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <ItemHeaderFooterSamples />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm font-medium text-muted-foreground">외곽선</p>
          <ItemHeaderFooterSamples variant="outline" />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm font-medium text-muted-foreground">흐리게</p>
          <ItemHeaderFooterSamples variant="muted" />
        </div>
      </div>
    </Example>
  )
}

function ImageItemSamples({ variant }: { variant?: "muted" }) {
  return (
    <>
      <Item variant={variant}>
        <ItemMedia variant="image">
          <Image
            src="/item/project.jpg"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          <ItemDescription>
            프로젝트 설정과 구성의 개요입니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant={variant}>
        <ItemMedia variant="image">
          <Image
            src="/item/document.jpg"
            alt="문서"
            width={40}
            height={40}
            className="object-cover"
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
      <Item variant={variant}>
        <ItemMedia variant="image">
          <Image
            src="/item/file.jpg"
            alt="파일"
            width={40}
            height={40}
            className="object-cover"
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
    </>
  )
}

function ImageItemsCompare() {
  return (
    <Example title="항목 이미지">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <ImageItemSamples />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">흐리게</p>
          <ImageItemSamples variant="muted" />
        </div>
      </div>
    </Example>
  )
}

function OutlineImageItems({ size = "default" }: { size?: "default" | "sm" | "xs" }) {
  const compact = size === "xs"

  return (
    <>
      <Item variant="outline" size={size}>
        <ItemMedia variant="image">
          <Image
            src="/item/project.jpg"
            alt="프로젝트"
            width={40}
            height={40}
            className="object-cover"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>프로젝트 대시보드</ItemTitle>
          {compact ? null : (
            <ItemDescription>
              프로젝트 설정과 구성의 개요입니다.
            </ItemDescription>
          )}
        </ItemContent>
      </Item>
      <Item variant="outline" size={size}>
        <ItemMedia variant="image">
          <Image
            src="/item/document.jpg"
            alt="문서"
            width={40}
            height={40}
            className="object-cover"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>문서</ItemTitle>
          {compact ? null : (
            <ItemDescription>메타데이터가 표시된 문서입니다.</ItemDescription>
          )}
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            보기
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size={size}>
        <ItemMedia variant="image">
          <Image
            src="/item/file.jpg"
            alt="파일"
            width={40}
            height={40}
            className="object-cover"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>파일 첨부</ItemTitle>
          {compact ? null : (
            <ItemDescription>
              이미지, 제목, 설명, 작업 버튼이 있는 파일입니다.
            </ItemDescription>
          )}
        </ItemContent>
        <ItemActions>
          <Button size="sm">다운로드</Button>
        </ItemActions>
      </Item>
    </>
  )
}

function OutlineVariantItemsWithImageSizeCompare() {
  return (
    <Example title="외곽선 - 항목 이미지">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <OutlineImageItems size="default" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <OutlineImageItems size="sm" />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">아주 작게</p>
          <OutlineImageItems size="xs" />
        </div>
      </div>
    </Example>
  )
}

