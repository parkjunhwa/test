import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup } from "@/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@/components/ui/toolbar"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react"

export default function ToolbarExample() {
  return (
    <ExampleWrapper>
      <ToolbarBasic />
      <ToolbarFormatting />
      <ToolbarVertical />
      <ToolbarDisabled />
      <ToolbarWithInput />
      <ToolbarWithSelect />
      <ToolbarWithMenu />
      <ToolbarWithLink />
    </ExampleWrapper>
  )
}

function ToolbarBasic() {
  return (
    <Example title="기본">
      <Toolbar>
        <ToolbarButton>저장</ToolbarButton>
        <ToolbarButton>복사</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton>삭제</ToolbarButton>
      </Toolbar>
    </Example>
  )
}

function ToolbarFormatting() {
  return (
    <Example title="서식">
      <Toolbar>
        <ToggleGroup defaultValue={["bold"]} multiple>
          <ToolbarButton render={<Toggle />} value="bold" aria-label="굵게">
            <BoldIcon />
          </ToolbarButton>
          <ToolbarButton render={<Toggle />} value="italic" aria-label="기울임">
            <ItalicIcon />
          </ToolbarButton>
          <ToolbarButton
            render={<Toggle />}
            value="underline"
            aria-label="밑줄"
          >
            <UnderlineIcon />
          </ToolbarButton>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToolbarGroup aria-label="정렬">
          <ToolbarButton aria-label="왼쪽 정렬">
            <AlignLeftIcon />
          </ToolbarButton>
          <ToolbarButton aria-label="가운데 정렬">
            <AlignCenterIcon />
          </ToolbarButton>
          <ToolbarButton aria-label="오른쪽 정렬">
            <AlignRightIcon />
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    </Example>
  )
}

function ToolbarVertical() {
  return (
    <Example title="세로">
      <Toolbar orientation="vertical">
        <ToolbarButton aria-label="굵게">
          <BoldIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="기울임">
          <ItalicIcon />
        </ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton aria-label="밑줄">
          <UnderlineIcon />
        </ToolbarButton>
      </Toolbar>
    </Example>
  )
}

function ToolbarDisabled() {
  return (
    <Example title="비활성">
      <Toolbar disabled>
        <ToolbarButton>저장</ToolbarButton>
        <ToolbarButton>내보내기</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton>삭제</ToolbarButton>
      </Toolbar>
    </Example>
  )
}

function ToolbarWithInput() {
  return (
    <Example title="입력 포함">
      <Toolbar>
        <ToolbarButton>찾기</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarInput placeholder="검색" aria-label="검색" />
      </Toolbar>
    </Example>
  )
}

function ToolbarWithSelect() {
  return (
    <Example title="선택 포함">
      <Toolbar>
        <ToolbarButton>본문</ToolbarButton>
        <ToolbarSeparator />
        <Select defaultValue="pretendard">
          <ToolbarButton render={<SelectTrigger className="h-8 border-0 shadow-none" />}>
            <SelectValue />
          </ToolbarButton>
          <SelectContent>
            <SelectItem value="pretendard">프리텐다드</SelectItem>
            <SelectItem value="noto">본고딕</SelectItem>
            <SelectItem value="mono">고정폭</SelectItem>
          </SelectContent>
        </Select>
      </Toolbar>
    </Example>
  )
}

function ToolbarWithMenu() {
  return (
    <Example title="메뉴 포함">
      <Toolbar>
        <ToolbarButton>파일</ToolbarButton>
        <DropdownMenu>
          <ToolbarButton render={<DropdownMenuTrigger />}>더보기</ToolbarButton>
          <DropdownMenuContent>
            <DropdownMenuItem>이름 바꾸기</DropdownMenuItem>
            <DropdownMenuItem>복제</DropdownMenuItem>
            <DropdownMenuItem>삭제</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Toolbar>
    </Example>
  )
}

function ToolbarWithLink() {
  return (
    <Example title="링크 포함">
      <Toolbar>
        <ToolbarButton>편집</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarLink href="#toolbar">51분 전 수정</ToolbarLink>
      </Toolbar>
    </Example>
  )
}
