import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupText,
} from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ChevronDownIcon, VolumeX, CheckIcon, AlertTriangleIcon, UserRoundXIcon, ShareIcon, CopyIcon, TrashIcon, ArrowRightIcon, FlipHorizontalIcon, FlipVerticalIcon, RotateCwIcon, SearchIcon, MinusIcon, PlusIcon, HeartIcon, AudioLinesIcon, ArrowLeftIcon } from "lucide-react"

export default function ButtonGroupExample() {
  return (
    <ExampleWrapper>
      <ButtonGroupBasic />
      <ButtonGroupWithInput />
      <ButtonGroupWithText />
      <ButtonGroupWithDropdown />
      <ButtonGroupWithSelect />
      <ButtonGroupWithIcons />
      <ButtonGroupWithInputGroup />
      <ButtonGroupWithFields />
      <ButtonGroupWithLike />
      <ButtonGroupWithSelectAndInput />
      <ButtonGroupNested />
      <ButtonGroupPagination />
      <ButtonGroupPaginationSplit />
      <ButtonGroupNavigation />
      <ButtonGroupTextAlignment />
      <ButtonGroupVertical />
      <ButtonGroupVerticalNested />
    </ExampleWrapper>
  )
}

function ButtonGroupBasic() {
  return (
    <Example title="기본">
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <Button variant="outline">버튼</Button>
          <Button variant="outline">다른 버튼</Button>
        </ButtonGroup>
      </div>
    </Example>
  )
}

function ButtonGroupWithInput() {
  return (
    <Example title="입력 포함">
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <Button variant="outline">버튼</Button>
          <Input placeholder="여기에 입력하세요..." />
        </ButtonGroup>
        <ButtonGroup>
          <Input placeholder="여기에 입력하세요..." />
          <Button variant="outline">버튼</Button>
        </ButtonGroup>
      </div>
    </Example>
  )
}

function ButtonGroupWithText() {
  return (
    <Example title="텍스트 포함">
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <ButtonGroupText>텍스트</ButtonGroupText>
          <Button variant="outline">다른 버튼</Button>
        </ButtonGroup>
        <ButtonGroup>
          <ButtonGroupText render={<Label htmlFor="input-text" />}>
            GPU Size
          </ButtonGroupText>
          <Input
            id="input-text"
            placeholder="여기에 입력하세요..."
            className="style-luma:border-border"
          />
        </ButtonGroup>
      </div>
    </Example>
  )
}

function ButtonGroupWithDropdown() {
  return (
    <Example title="드롭다운 포함">
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <Button variant="outline">업데이트</Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size="icon" />}
            >
              <ChevronDownIcon
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>사용 안 함</DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                제거
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">팔로우</Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size="icon" />}
            >
              <ChevronDownIcon
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-50">
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <VolumeX
                  />
                  대화 음소거
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CheckIcon
                  />
                  읽음으로 표시
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <AlertTriangleIcon
                  />
                  대화 신고
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <UserRoundXIcon
                  />
                  사용자 차단
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ShareIcon
                  />
                  대화 공유
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CopyIcon
                  />
                  대화 복사
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem variant="destructive">
                  <TrashIcon
                  />
                  대화 삭제
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
      </div>
    </Example>
  )
}

const currencyItems = [
  { label: "₩", value: "₩" },
  { label: "€", value: "€" },
  { label: "£", value: "£" },
]

function ButtonGroupWithSelect() {
  return (
    <Example title="선택 포함">
      <Field>
        <Label htmlFor="amount">금액</Label>
        <ButtonGroup>
          <Select items={currencyItems} defaultValue={currencyItems[0]}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {currencyItems.map((item) => (
                  <SelectItem key={item.value} value={item}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Input placeholder="보낼 금액 입력" />
          <Button variant="outline">
            <ArrowRightIcon
            />
          </Button>
        </ButtonGroup>
      </Field>
    </Example>
  )
}

function ButtonGroupWithIcons() {
  return (
    <Example title="아이콘 포함">
      <div className="flex flex-col gap-4">
        <ButtonGroup>
          <Button variant="outline">
            <FlipHorizontalIcon
            />
          </Button>
          <Button variant="outline">
            <FlipVerticalIcon
            />
          </Button>
          <Button variant="outline">
            <RotateCwIcon
            />
          </Button>
        </ButtonGroup>
      </div>
    </Example>
  )
}

function ButtonGroupWithInputGroup() {
  return (
    <Example title="입력 그룹 포함">
      <div className="flex flex-col gap-4">
        <InputGroup>
          <InputGroupInput placeholder="검색어를 입력하세요..." />
          <InputGroupAddon
            align="inline-start"
            className="text-muted-foreground"
          >
            <SearchIcon
            />
          </InputGroupAddon>
        </InputGroup>
      </div>
    </Example>
  )
}

function ButtonGroupWithFields() {
  return (
    <Example title="필드 포함">
      <FieldGroup className="grid grid-cols-3 gap-4">
        <Field className="col-span-2">
          <Label htmlFor="width">너비</Label>
          <ButtonGroup>
            <InputGroup>
              <InputGroupInput id="width" />
              <InputGroupAddon className="text-muted-foreground">
                W
              </InputGroupAddon>
              <InputGroupAddon
                align="inline-end"
                className="text-muted-foreground"
              >
                px
              </InputGroupAddon>
            </InputGroup>
            <Button variant="outline" size="icon">
              <MinusIcon
              />
            </Button>
            <Button variant="outline" size="icon">
              <PlusIcon
              />
            </Button>
          </ButtonGroup>
        </Field>
      </FieldGroup>
    </Example>
  )
}

function ButtonGroupWithLike() {
  return (
    <Example title="좋아요 포함">
      <ButtonGroup>
        <Button variant="outline">
          <HeartIcon data-icon="inline-start" />{" "}
          좋아요
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="w-12"
          render={<span />}
          nativeButton={false}
        >
          1.2K
        </Button>
      </ButtonGroup>
    </Example>
  )
}

const durationItems = [
  { label: "시간", value: "hours" },
  { label: "일", value: "days" },
  { label: "주", value: "weeks" },
]

function ButtonGroupWithSelectAndInput() {
  return (
    <Example title="선택 and 입력 포함">
      <ButtonGroup>
        <Select items={durationItems} defaultValue={durationItems[0]}>
          <SelectTrigger id="duration">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {durationItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input />
      </ButtonGroup>
    </Example>
  )
}

function ButtonGroupNested() {
  return (
    <Example title="중첩">
      <ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon">
            <PlusIcon
            />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <InputGroup>
            <InputGroupInput placeholder="메시지를 보내세요..." />
            <Tooltip>
              <TooltipTrigger render={<InputGroupAddon align="inline-end" />}>
                <AudioLinesIcon
                />
              </TooltipTrigger>
              <TooltipContent>음성 모드</TooltipContent>
            </Tooltip>
          </InputGroup>
        </ButtonGroup>
      </ButtonGroup>
    </Example>
  )
}

function ButtonGroupPagination() {
  return (
    <Example title="페이지네이션">
      <ButtonGroup>
        <Button variant="outline" size="sm">
          <ArrowLeftIcon data-icon="inline-start" />
          이전
        </Button>
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
        <Button variant="outline" size="sm">
          4
        </Button>
        <Button variant="outline" size="sm">
          5
        </Button>
        <Button variant="outline" size="sm">
          다음
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </ButtonGroup>
    </Example>
  )
}

function ButtonGroupPaginationSplit() {
  return (
    <Example title="나뉜 페이지네이션">
      <ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="sm">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            4
          </Button>
          <Button variant="outline" size="sm">
            5
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon-xs">
            <ArrowLeftIcon
            />
          </Button>
          <Button variant="outline" size="icon-xs">
            <ArrowRightIcon
            />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
    </Example>
  )
}

function ButtonGroupNavigation() {
  return (
    <Example title="내비게이션">
      <ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">
            <ArrowLeftIcon
            />
          </Button>
          <Button variant="outline">
            <ArrowRightIcon
            />
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="내비게이션 버튼 하나">
          <Button variant="outline" size="icon">
            <ArrowLeftIcon
            />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
    </Example>
  )
}

function ButtonGroupTextAlignment() {
  return (
    <Example title="텍스트 정렬">
      <Field>
        <Label id="alignment-label">텍스트 정렬</Label>
        <ButtonGroup aria-labelledby="alignment-label">
          <Button variant="outline" size="sm">
            왼쪽
          </Button>
          <Button variant="outline" size="sm">
            가운데
          </Button>
          <Button variant="outline" size="sm">
            오른쪽
          </Button>
          <Button variant="outline" size="sm">
            양쪽 정렬
          </Button>
        </ButtonGroup>
      </Field>
    </Example>
  )
}

function ButtonGroupVertical() {
  return (
    <Example title="세로">
      <div className="flex gap-6">
        <ButtonGroup
          orientation="vertical"
          aria-label="미디어 컨트롤"
          className="h-fit"
        >
          <Button variant="outline" size="icon">
            <PlusIcon
            />
          </Button>
          <Button variant="outline" size="icon">
            <MinusIcon
            />
          </Button>
        </ButtonGroup>
      </div>
    </Example>
  )
}

function ButtonGroupVerticalNested() {
  return (
    <Example title="세로 중첩">
      <ButtonGroup orientation="vertical" aria-label="디자인 도구">
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon">
            <SearchIcon
            />
          </Button>
          <Button variant="outline" size="icon">
            <CopyIcon
            />
          </Button>
          <Button variant="outline" size="icon">
            <ShareIcon
            />
          </Button>
        </ButtonGroup>
        <ButtonGroup orientation="vertical">
          <Button variant="outline" size="icon">
            <FlipHorizontalIcon
            />
          </Button>
          <Button variant="outline" size="icon">
            <FlipVerticalIcon
            />
          </Button>
          <Button variant="outline" size="icon">
            <RotateCwIcon
            />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon">
            <TrashIcon
            />
          </Button>
        </ButtonGroup>
      </ButtonGroup>
    </Example>
  )
}
