import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { ArrowUpRightIcon, CircleDashedIcon, FolderIcon, PlusIcon } from "lucide-react"

export default function EmptyExample() {
  return (
    <ExampleWrapper>
      <EmptyBasic />
      <EmptyWithMutedBackground />
      <EmptyWithBorder />
      <EmptyWithIcon />
      <EmptyWithMutedBackgroundAlt />
      <EmptyInCard />
    </ExampleWrapper>
  )
}

function EmptyBasic() {
  return (
    <Example title="기본">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>아직 프로젝트가 없습니다</EmptyTitle>
          <EmptyDescription>
            아직 프로젝트가 없습니다. 첫 프로젝트를 만들어 시작하세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button render={<a href="#" />} nativeButton={false}>
              프로젝트 만들기
            </Button>
            <Button variant="outline">프로젝트 가져오기</Button>
          </div>
          <Button
            variant="link"
            render={<a href="#" />}
            className="text-muted-foreground"
            nativeButton={false}
          >
            자세히 보기 
            <ArrowUpRightIcon
            />
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}

function EmptyWithMutedBackground() {
  return (
    <Example title="흐린 배경 포함">
      <Empty className="bg-muted">
        <EmptyHeader>
          <EmptyTitle>결과를 찾지 못했습니다</EmptyTitle>
          <EmptyDescription>
            검색 결과가 없습니다. 검색어를 바꿔 보세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>다시 시도</Button>
          <Button
            variant="link"
            render={<a href="#" />}
            className="text-muted-foreground"
            nativeButton={false}
          >
            자세히 보기 
            <ArrowUpRightIcon
            />
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}

function EmptyWithBorder() {
  return (
    <Example title="테두리 포함">
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>404 - 찾을 수 없음</EmptyTitle>
          <EmptyDescription>
            찾는 페이지가 없습니다. 아래에서 필요한 내용을 검색해 보세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <InputGroup className="w-3/4">
            <InputGroupInput placeholder="페이지를 검색해 보세요..." />
            <InputGroupAddon>
              <CircleDashedIcon
              />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <EmptyDescription>
            도움이 필요하신가요? <a href="#">지원팀에 문의</a>
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </Example>
  )
}

function EmptyWithIcon() {
  return (
    <Example title="아이콘 포함">
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderIcon
            />
          </EmptyMedia>
          <EmptyTitle>표시할 내용이 없습니다</EmptyTitle>
          <EmptyDescription>
            아직 글이 없습니다. <a href="#">첫 글</a>을 작성해 시작하세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline">
            <PlusIcon data-icon="inline-start" />
            새 글
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}

function EmptyWithMutedBackgroundAlt() {
  return (
    <Example title="흐린 배경 (대체) 포함">
      <Empty className="bg-muted/50">
        <EmptyHeader>
          <EmptyTitle>404 - 찾을 수 없음</EmptyTitle>
          <EmptyDescription>
            찾는 페이지가 없습니다. 아래에서 필요한 내용을 검색해 보세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <InputGroup className="w-3/4">
            <InputGroupInput placeholder="페이지를 검색해 보세요..." />
            <InputGroupAddon>
              <CircleDashedIcon
              />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <EmptyDescription>
            도움이 필요하신가요? <a href="#">지원팀에 문의</a>
          </EmptyDescription>
        </EmptyContent>
      </Empty>
    </Example>
  )
}

function EmptyInCard() {
  return (
    <Example title="카드 안">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderIcon
            />
          </EmptyMedia>
          <EmptyTitle>아직 프로젝트가 없습니다</EmptyTitle>
          <EmptyDescription>
            아직 프로젝트가 없습니다. 첫 프로젝트를 만들어 시작하세요.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button render={<a href="#" />} nativeButton={false}>
              프로젝트 만들기
            </Button>
            <Button variant="outline">프로젝트 가져오기</Button>
          </div>
          <Button
            variant="link"
            render={<a href="#" />}
            className="text-muted-foreground"
            nativeButton={false}
          >
            자세히 보기 
            <ArrowUpRightIcon
            />
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}
