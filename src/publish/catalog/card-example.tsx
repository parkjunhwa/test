"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"
import { CaptionsIcon, PlusIcon } from "lucide-react"

const spacingOptions = [
  {
    className: "[--card-spacing:--spacing(4)]",
    label: "16px",
    value: "4",
  },
  {
    className: "[--card-spacing:--spacing(5)]",
    label: "20px",
    value: "5",
  },
  {
    className: "[--card-spacing:--spacing(6)]",
    label: "24px",
    value: "6",
  },
  {
    className: "[--card-spacing:--spacing(8)]",
    label: "32px",
    value: "8",
  },
]

export default function CardExample() {
  return (
    <ExampleWrapper>
      <CardDefault />
      <CardSmall />
      <CardContentEdgeToEdge />
      <CardCustomSpacing />
      <CardHeaderWithBorder />
      <CardFooterWithBorder />
      <CardHeaderWithBorderSmall />
      <CardFooterWithBorderSmall />
      <CardWithImage />
      <CardWithImageSmall />
      <CardLogin />
      <CardMeetingNotes />
    </ExampleWrapper>
  )
}

function CardContentEdgeToEdge() {
  return (
    <Example title="가장자리까지 내용">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>서비스 약관</CardTitle>
          <CardDescription>
            동의하기 전에 약관을 확인하세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="-mb-(--card-spacing) px-0">
          <div className="max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed">
            <p>
              이 약관은 공유 문서, 프로젝트 파일, 협업 도구를 포함한 작업공간 이용에 적용됩니다.
            </p>
            <p>
              올린 내용과, 팀이 보거나 수정할 권한을 갖는지 확인할 책임은 사용자에게 있습니다.
            </p>
            <p>
              서비스가 바뀌면 기능이나 한도도 달라질 수 있습니다. 업무에 큰 영향이 있으면 작업공간 관리자에게 알립니다.
            </p>
            <p>
              계속하면 계정 정보를 안전하게 지키고 조직의 이용 정책을 따르겠다는 뜻입니다.
            </p>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">거절</Button>
          <Button>수락</Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardCustomSpacing() {
  const [spacing, setSpacing] = React.useState("4")
  const selectedSpacing = spacingOptions.find(
    (option) => option.value === spacing
  )

  return (
    <Example title="사용자 간격">
      <div className="mx-auto grid w-full max-w-sm gap-4">
        <ToggleGroup
          value={[spacing]}
          onValueChange={(value) => {
            if (value[0]) {
              setSpacing(value[0])
            }
          }}
          variant="outline"
          size="sm"
          className="justify-center"
        >
          {spacingOptions.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Card className={selectedSpacing?.className}>
          <CardHeader>
            <CardTitle>릴리스 상태</CardTitle>
            <CardDescription>
              출시 신호의 준비 상태를 추적합니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 rounded-lg bg-muted/50 p-3 text-sm style-lyra:rounded-none style-sera:rounded-none">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">검사를 통과했습니다</span>
                <span className="font-medium">24 / 26</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">남은 장애</span>
                <span className="font-medium">2</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Example>
  )
}

function CardLogin() {
  return (
    <Example title="로그인">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>계정에 로그인</CardTitle>
          <CardDescription>
            로그인하려면 아래에 이메일을 입력하세요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">이메일</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">비밀번호</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block underline-offset-4 hover:underline"
                  >
                    비밀번호를 잊으셨나요?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            로그인
          </Button>
          <Button variant="outline" className="w-full">
            Google로 로그인
          </Button>
          <div className="mt-4 text-center">
            계정이 없나요?{" "}
            <a href="#" className="underline underline-offset-4">
              가입
            </a>
          </div>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardMeetingNotes() {
  return (
    <Example title="회의 메모">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>회의 메모</CardTitle>
          <CardDescription>
            고객 회의의 기록입니다.
          </CardDescription>
          <CardAction>
            <Button variant="outline" size="sm">
              <CaptionsIcon data-icon="inline-start" />
              받아쓰기
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>
            고객이 모바일 대응을 중심으로 대시보드를 다시 디자인해 달라고 했습니다.
          </p>
          <ol className="mt-4 flex list-decimal flex-col gap-2 pl-6">
            <li>일간과 주간 지표를 위한 새 분석 위젯</li>
            <li>단순해진 내비게이션 메뉴</li>
            <li>다크 모드 지원</li>
            <li>일정: 6주</li>
            <li>다음 주 화요일에 후속 회의가 잡혀 있습니다</li>
          </ol>
        </CardContent>
        <CardFooter>
          <AvatarGroup>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/maxleiter.png"
                alt="@maxleiter"
              />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage
                src="https://github.com/evilrabbit.png"
                alt="@evilrabbit"
              />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+8</AvatarGroupCount>
          </AvatarGroup>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardWithImage() {
  return (
    <Example title="Image 포함">
      <Card size="default" className="relative mx-auto w-full max-w-sm pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color" />
        <img
          src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="사진: Unsplash"
          title="사진: Unsplash"
          className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
        />
        <CardHeader>
          <CardTitle>아름다운 풍경</CardTitle>
          <CardDescription>
            자연의 아름다움이 잘 담긴 풍경입니다.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button className="w-full">
            <PlusIcon data-icon="inline-start" />
            버튼
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardWithImageSmall() {
  return (
    <Example title="Image (작게) 포함">
      <Card size="sm" className="relative mx-auto w-full max-w-sm pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color" />
        <img
          src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="사진: Unsplash"
          title="사진: Unsplash"
          className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
        />
        <CardHeader>
          <CardTitle>아름다운 풍경</CardTitle>
          <CardDescription>
            자연의 아름다움이 잘 담긴 풍경입니다.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button size="sm" className="w-full">
            <PlusIcon data-icon="inline-start" />
            버튼
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardHeaderWithBorder() {
  return (
    <Example title="테두리 있는 머리글">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>테두리 있는 머리글</CardTitle>
          <CardDescription>
            아래 테두리가 있는 머리글을 가진 카드입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            머리글에 아래 테두리가 있어 내용과 시각적으로 구분됩니다.
          </p>
        </CardContent>
      </Card>
    </Example>
  )
}

function CardFooterWithBorder() {
  return (
    <Example title="테두리 있는 바닥글">
      <Card className="mx-auto w-full max-w-sm">
        <CardContent>
          <p>
            바닥글에 위 테두리가 있어 내용과 시각적으로 구분됩니다.
          </p>
        </CardContent>
        <CardFooter className="border-t">
          <Button variant="outline" className="w-full">
            테두리 있는 바닥글
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardDefault() {
  return (
    <Example title="기본 크기">
      <Card size="default" className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>기본 카드</CardTitle>
          <CardDescription>
            이 카드는 기본 크기를 사용합니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            카드는 크기 속성을 받으며, 기본값은 보통 간격의 default입니다.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            작업
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardSmall() {
  return (
    <Example title="작은 크기">
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardHeader>
          <CardTitle>작은 카드</CardTitle>
          <CardDescription>
            이 카드는 작은 크기를 사용합니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            카드를 더 작게 보이려면 크기 속성을 sm으로 두면 됩니다.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" size="sm" className="w-full">
            작업
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

function CardHeaderWithBorderSmall() {
  return (
    <Example title="테두리 있는 머리글 (작게)">
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardHeader className="border-b">
          <CardTitle>테두리 있는 머리글</CardTitle>
          <CardDescription>
            아래 테두리가 있는 머리글을 가진 작은 카드입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            머리글에 아래 테두리가 있어 내용과 시각적으로 구분됩니다.
          </p>
        </CardContent>
      </Card>
    </Example>
  )
}

function CardFooterWithBorderSmall() {
  return (
    <Example title="테두리 있는 바닥글 (작게)">
      <Card size="sm" className="mx-auto w-full max-w-sm">
        <CardContent>
          <p>
            바닥글에 위 테두리가 있어 내용과 시각적으로 구분됩니다.
          </p>
        </CardContent>
        <CardFooter className="border-t">
          <Button variant="outline" size="sm" className="w-full">
            테두리 있는 바닥글
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}
