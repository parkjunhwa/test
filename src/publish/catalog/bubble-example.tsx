import * as React from "react"
import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { ChevronDownIcon, ThumbsUpIcon, ThumbsDownIcon } from "lucide-react"

export default function BubbleExample() {
  return (
    <ExampleWrapper>
      <BubbleSizes />
      <BubbleVariants />
      <BubbleAlignment />
      <BubbleGrouped />
      <BubbleCollapsible />
      <BubbleButtonLinks />
      <BubbleWithReactions />
      <BubbleReactionsButtons />
    </ExampleWrapper>
  )
}

function BubbleVariants() {
  return (
    <Example title="변형">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>
            기본 말풍선은 대화에서 사용자 쪽에 주요 색을 씁니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            보조 말풍선은 도우미와 대화 내용에 쓰는 기본 중립 배경입니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            흐린 말풍선은 조용한 시스템 메모나 보조 내용의 강조를 낮춥니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent>
            틴트 말풍선은 주요 색이 너무 강할 때 더 부드러운 색을 씁니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="outline">
          <BubbleContent>
            외곽선 말풍선은 메시지에 테두리를 두를 때 씁니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="destructive">
          <BubbleContent>
            삭제 말풍선은 대화 안의 오류나 실패한 작업을 표시합니다.
          </BubbleContent>
        </Bubble>
        <Bubble variant="ghost">
          <BubbleContent>
            <span className="whitespace-pre-wrap">
              {`Ghost bubbles work for assistant text and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container.

Ghost bubbles are full width and can take the full width of the container.
`}
            </span>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleSizes() {
  return (
    <Example title="크기">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>한 줄 말풍선입니다.</BubbleContent>
        </Bubble>
        <Bubble>
          <BubbleContent>
            여러 줄 말풍선입니다. 다음 줄로 넘어가고 모서리 둥글기가 달라져야 합니다.
          </BubbleContent>
        </Bubble>
        <Bubble>
          <BubbleContent>
            <p>이 말풍선은 여러 줄입니다.</p>
            <p>
              다음 줄로 넘어가고 모서리 둥글기가 달라져야 합니다.
            </p>
            <p>줄바꿈을 보기 위한 추가 텍스트입니다.</p>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleGrouped() {
  return (
    <Example title="묶음">
      <div className="flex w-full max-w-md flex-col gap-8">
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>감사 검토를 마쳤습니다.</BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>
              레지스트리 결과는 깨끗해 보이지만, 오래된 경로가 하나 있습니다.
            </BubbleContent>
          </Bubble>
          <Bubble variant="secondary">
            <BubbleContent>지금 제거할까요?</BubbleContent>
          </Bubble>
        </BubbleGroup>
        <BubbleGroup>
          <Bubble variant="tinted" align="end">
            <BubbleContent>네, 정리해 주세요.</BubbleContent>
          </Bubble>
          <Bubble variant="tinted" align="end">
            <BubbleContent>그다음 레지스트리 빌드를 다시 실행하세요.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </div>
    </Example>
  )
}

const text = `The accessibility review found two focus states that were visually too subtle in dark mode.

I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.

The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`

const previewLength = 180

function BubbleCollapsible() {
  const [open, setOpen] = React.useState(false)
  const isLong = text.length > previewLength
  const preview = `${text.slice(0, previewLength)}...`

  return (
    <Example title="접기">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Collapsible open={open} onOpenChange={setOpen}>
          <Bubble variant="muted" align="end">
            <BubbleContent className="whitespace-pre-line">
              <div>{open || !isLong ? text : preview}</div>
              {isLong ? (
                <CollapsibleTrigger
                  render={
                    <Button
                      variant="link"
                      className="gap-1 p-0 text-muted-foreground"
                    />
                  }
                >
                  {open ? "접기" : "더 보기"}
                  <ChevronDownIcon data-icon="inline-end" className="group-data-panel-open/button:rotate-180" />
                </CollapsibleTrigger>
              ) : null}
            </BubbleContent>
          </Bubble>
        </Collapsible>
        <Bubble variant="ghost">
          <BubbleContent>
            <span className="whitespace-pre-wrap">
              {`Ghost bubbles work for assistant text and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container.

Use this for content that needs the whole row.`}
            </span>
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleWithReactions() {
  return (
    <Example title="반응 위치">
      <div className="flex w-full max-w-md flex-col gap-12">
        <Marker variant="separator">
          <MarkerContent>side=bottom align=end</MarkerContent>
        </Marker>
        <Bubble>
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions
            side="bottom"
            align="end"
            role="img"
            aria-label="Reaction: thumbs up"
          >
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary" align="end">
          <BubbleContent>
            여러 줄로 넘어가는 긴 메시지입니다. 반응 위치를 살펴보기 좋습니다.
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, surprised"
          >
            <span>👍</span>
            <span>😮</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="tinted">
          <BubbleContent>
            여러 줄로 넘어가는 긴 메시지입니다. 반응 위치를 살펴보기 좋습니다.
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="end"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes, and 8 more"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
            <span>+8</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=bottom align=start</MarkerContent>
        </Marker>
        <Bubble variant="secondary">
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label="Reaction: fire"
          >
            <span>🔥</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            여러 줄로 넘어가는 긴 메시지입니다. 반응 위치를 살펴보기 좋습니다.
          </BubbleContent>
          <BubbleReactions
            side="bottom"
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=top align=start</MarkerContent>
        </Marker>
        <Bubble variant="secondary">
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions
            side="top"
            align="start"
            role="img"
            aria-label="Reaction: fire"
          >
            <span>🔥</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent>
            여러 줄로 넘어가는 긴 메시지입니다. 반응 위치를 살펴보기 좋습니다.
          </BubbleContent>
          <BubbleReactions
            side="top"
            align="start"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>side=bottom align=end</MarkerContent>
        </Marker>
        <Bubble variant="muted">
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions
            side="top"
            align="end"
            role="img"
            aria-label="Reaction: thumbs up"
          >
            <span>👍</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            여러 줄로 넘어가는 긴 메시지입니다. 반응 위치를 확인하세요.
          </BubbleContent>
          <BubbleReactions
            side="top"
            align="end"
            role="img"
            aria-label="Reactions: thumbs up, surprised, fire, eyes"
            className="px-1.5 py-0.5"
          >
            <span>👍</span>
            <span>😮</span>
            <span>🔥</span>
            <span>👀</span>
          </BubbleReactions>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleReactionsButtons() {
  return (
    <Example title="반응 버튼">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions>
            <Button
              variant="outline"
              size="xs"
              onClick={() =>
                toast("말풍선 반응의 버튼을 눌렀습니다")
              }
            >
              버튼
            </Button>
          </BubbleReactions>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>한 줄 메시지입니다.</BubbleContent>
          <BubbleReactions align="start">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => toast("축하!")}
            >
              🎉
            </Button>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="tinted">
          <BubbleContent>
            먼저 영화를 보고 저녁을 먹으러 가요. 같이 갈래요?
          </BubbleContent>
          <BubbleReactions className="gap-1 bg-background">
            <Button
              variant="secondary"
              size="icon-xs"
              aria-label="좋아요"
              onClick={() => toast("동의합니다!")}
            >
              <ThumbsUpIcon
              />
            </Button>
            <Button
              variant="secondary"
              size="icon-xs"
              aria-label="싫어요"
              onClick={() => toast("동의하지 않습니다!")}
            >
              <ThumbsDownIcon
              />
            </Button>
          </BubbleReactions>
        </Bubble>
      </div>
    </Example>
  )
}

function BubbleAlignment() {
  return (
    <Example title="정렬">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble variant="muted">
          <BubbleContent>이 말풍선은 시작 쪽에 정렬됩니다.</BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>이 말풍선은 끝 쪽에 정렬됩니다.</BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent>
            여러 줄 말풍선이 시작 쪽에 붙습니다. 줄이 바뀌면 대화가 묶인 쪽의 모서리가 달라져야 합니다.
          </BubbleContent>
        </Bubble>
        <Bubble align="end">
          <BubbleContent>
            여러 줄 말풍선이 끝 쪽에 붙습니다. 반대쪽에 놓이고, 줄이 바뀌면 모서리 둥글기가 맞아야 합니다.
          </BubbleContent>
        </Bubble>
      </div>
    </Example>
  )
}

const quickReplies = [
  {
    label: "계정 도움이 필요합니다.",
    message: "계정 도움이 필요합니다.",
  },
  {
    label: "비밀번호를 잊었습니다.",
    message: "비밀번호를 잊었습니다.",
  },
  {
    label:
      "다른 질문이 있습니다. 사람과 이야기하고 싶어요. 도와주시겠어요?",
    message: "다른 질문이 있습니다.",
  },
]

function BubbleButtonLinks() {
  return (
    <Example title="버튼과 링크">
      <div className="flex w-full max-w-md flex-col gap-8">
        <Bubble>
          <BubbleContent render={<a href="#" />}>
            This bubble is a link.
          </BubbleContent>
        </Bubble>
        <Bubble variant="secondary">
          <BubbleContent render={<button type="button" />}>
            This one is a button you can click.
          </BubbleContent>
        </Bubble>
        <Bubble variant="muted">
          <BubbleContent render={<button type="button" />}>
            You can also do tinted buttons. Even ones that are multilines.
          </BubbleContent>
        </Bubble>
        <Marker variant="separator">
          <MarkerContent>채팅 제안</MarkerContent>
        </Marker>
        <Bubble>
          <BubbleContent>오늘 무엇을 도와드릴까요?</BubbleContent>
        </Bubble>
        <BubbleGroup>
          {quickReplies.map((reply) => (
            <Bubble key={reply.label} variant="outline" align="end">
              <BubbleContent
                className="border-dashed border-primary"
                render={
                  <button type="button" onClick={() => toast(reply.message)} />
                }
              >
                {reply.label}
              </BubbleContent>
            </Bubble>
          ))}
        </BubbleGroup>
      </div>
    </Example>
  )
}
