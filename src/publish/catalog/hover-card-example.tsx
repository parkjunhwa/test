import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function HoverCardExample() {
  return (
    <ExampleWrapper>
      <HoverCardBasic />
      <HoverCardProfile />
      <HoverCardDelay />
      <HoverCardSides />
      <HoverCardInDialog />
    </ExampleWrapper>
  )
}

function HoverCardBasic() {
  return (
    <Example title="기본">
      <HoverCard>
        <HoverCardTrigger
          delay={100}
          closeDelay={100}
          render={<Button variant="link" className="px-0" />}
        >
          @샘플데쉬보드
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex flex-col gap-1">
            <h4 className="font-medium">샘플데쉬보드</h4>
            <p className="text-muted-foreground">
              Base UI 컴포넌트 예제를 모아 둔 퍼블리싱 화면입니다.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Example>
  )
}

function HoverCardProfile() {
  return (
    <Example title="프로필">
      <HoverCard>
        <HoverCardTrigger
          delay={80}
          closeDelay={80}
          render={<Button variant="outline" />}
        >
          작성자 보기
        </HoverCardTrigger>
        <HoverCardContent className="w-72">
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>관</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <h4 className="font-medium">관리자</h4>
              <p className="text-muted-foreground">
                최근 활동: 컴포넌트 카탈로그 업데이트
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Example>
  )
}

function HoverCardDelay() {
  return (
    <Example title="지연">
      <HoverCard>
        <HoverCardTrigger
          delay={600}
          closeDelay={200}
          render={<Button variant="outline" />}
        >
          천천히 열기
        </HoverCardTrigger>
        <HoverCardContent>
          <p>마우스를 잠시 올려 두면 카드가 나타납니다.</p>
        </HoverCardContent>
      </HoverCard>
    </Example>
  )
}

const HOVER_CARD_SIDES = [
  "inline-start",
  "left",
  "top",
  "bottom",
  "right",
  "inline-end",
] as const

function HoverCardSides() {
  return (
    <Example title="방향" containerClassName="col-span-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {HOVER_CARD_SIDES.map((side) => (
          <HoverCard key={side}>
            <HoverCardTrigger
              delay={100}
              closeDelay={100}
              render={<Button variant="outline" className="capitalize" />}
            >
              {{
                "inline-start": "인라인 시작",
                left: "왼쪽",
                top: "위",
                bottom: "아래",
                right: "오른쪽",
                "inline-end": "인라인 끝",
              }[side]}
            </HoverCardTrigger>
            <HoverCardContent side={side}>
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2">
                <h4 className="font-medium">호버 카드</h4>
                <p>
                  이 호버 카드는 트리거의{" "}
                  {{
                    "inline-start": "인라인 시작",
                    left: "왼쪽",
                    top: "위",
                    bottom: "아래",
                    right: "오른쪽",
                    "inline-end": "인라인 끝",
                  }[side]}
                  쪽에 나타납니다.
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>
    </Example>
  )
}

function HoverCardInDialog() {
  return (
    <Example title="대화상자 안">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>호버 카드 예제</DialogTitle>
            <DialogDescription>
              아래 버튼 위에 마우스를 올리면 호버 카드가 나옵니다.
            </DialogDescription>
          </DialogHeader>
          <HoverCard>
            <HoverCardTrigger
              delay={100}
              closeDelay={100}
              render={<Button variant="outline" className="w-fit" />}
            >
              마우스를 올려 보세요
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="flex flex-col style-vega:gap-2 style-nova:gap-1.5 style-lyra:gap-1 style-maia:gap-2 style-mira:gap-1 style-luma:gap-2">
                <h4 className="font-medium">호버 카드</h4>
                <p>
                  이 호버 카드는 대화상자 안에 있습니다. 버튼 위에 마우스를 올려 보세요.
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
