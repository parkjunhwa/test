import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { ArrowRightIcon } from "lucide-react"

export default function SpinnerExample() {
  return (
    <ExampleWrapper>
      <SpinnerBasic />
      <SpinnerInButtons />
      <SpinnerInBadges />
      <SpinnerInInputGroup />
      <SpinnerInEmpty />
    </ExampleWrapper>
  )
}

function SpinnerBasic() {
  return (
    <Example title="기본">
      <div className="flex items-center gap-6">
        <Spinner />
        <Spinner className="size-6" />
      </div>
    </Example>
  )
}

function SpinnerInButtons() {
  return (
    <Example title="버튼 안">
      <div className="flex flex-wrap items-center gap-4">
        <Button>
          <Spinner data-icon="inline-start" /> 제출
        </Button>
        <Button disabled>
          <Spinner data-icon="inline-start" /> 비활성
        </Button>
        <Button variant="outline" disabled>
          <Spinner data-icon="inline-start" /> 외곽선
        </Button>
        <Button variant="outline" size="icon" disabled>
          <Spinner data-icon="inline-start" />
          <span className="sr-only">불러오는 중...</span>
        </Button>
      </div>
    </Example>
  )
}

function SpinnerInBadges() {
  return (
    <Example title="배지 안" className="items-center justify-center">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Badge>
          <Spinner data-icon="inline-start" />
          배지
        </Badge>
        <Badge variant="secondary">
          <Spinner data-icon="inline-start" />
          배지
        </Badge>
        <Badge variant="destructive">
          <Spinner data-icon="inline-start" />
          배지
        </Badge>
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          배지
        </Badge>
      </div>
    </Example>
  )
}

function SpinnerInInputGroup() {
  return (
    <Example title="입력 그룹 안">
      <Field>
        <FieldLabel htmlFor="input-group-spinner">입력 그룹</FieldLabel>
        <InputGroup>
          <InputGroupInput id="input-group-spinner" />
          <InputGroupAddon>
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </Example>
  )
}

function SpinnerInEmpty() {
  return (
    <Example title="빈 상태 안" containerClassName="lg:col-span-full">
      <Empty className="min-h-[300px]">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Spinner />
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
            nativeButton={false}
            className="text-muted-foreground"
          >
            자세히 보기 
            <ArrowRightIcon
            />
          </Button>
        </EmptyContent>
      </Empty>
    </Example>
  )
}
