import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { createChat, getMessageText } from "@/lib/ai"
import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/components/ui/marker"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Spinner } from "@/components/ui/spinner"
import { ArrowUpIcon, StopCircleIcon } from "lucide-react"

export default function MessageScrollerExample() {
  return (
    <ExampleWrapper>
      <MessageScrollerStatic />
      <MessageScrollerDemo />
    </ExampleWrapper>
  )
}

function MessageScrollerStatic() {
  const notes = [
    "회의는 2026.12.21 10:00에 시작합니다.",
    "안건은 컴포넌트 카탈로그 확장입니다.",
    "예제 카드는 화면 너비에 맞춰 배치됩니다.",
    "스크롤을 올리면 이전 메시지를 볼 수 있습니다.",
    "아래 버튼으로 다시 맨 아래로 이동할 수 있습니다.",
    "입력창은 목록과 분리되어 있습니다.",
  ]

  return (
    <Example title="고정 대화">
      <Card className="h-80 w-full">
        <CardHeader>
          <CardTitle>팀 메모</CardTitle>
          <CardDescription>저장된 대화만 보여 줍니다.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 overflow-hidden p-0">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="p-(--card-spacing)">
                  {notes.map((note, index) => (
                    <MessageScrollerItem key={note} messageId={`note-${index}`}>
                      <Message align={index % 2 === 0 ? "start" : "end"}>
                        <MessageContent>
                          <Bubble variant={index % 2 === 0 ? "muted" : "default"}>
                            <BubbleContent>{note}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </CardContent>
      </Card>
    </Example>
  )
}

const chat = createChat()
  .user("안녕하세요!")
  .sleep(2000)
  .assistant("잘 지내고 있나요?")
  .user(
    `제품 문서용 AI 채팅 화면을 프로토타입으로 만들고 있습니다.

컴포넌트를 어떻게 나누면 좋을지 잡아 주고, v1에 넣었다가 나중에 후회할 점도 알려 주세요.`
  )
  .sleep(2000)
  .assistant(
    `## 권장 레이아웃

스크롤과 입력창이 서로 방해하지 않도록 채팅을 세 층으로 나누세요.

| 층 | 역할 |
| --- | --- |
| **셸** | 카드 또는 페이지 틀, 제목, 상태 표시 |
| **대화 목록** | \`overflow-y-auto\` 메시지 목록 |
| **입력창** | 입력 그룹, 보내기, 중지 |

### 메시지 표시

- **사용자 메시지**: 오른쪽 정렬, 옅은 배경, \`max-w-[80%]\`.
- **도우미 메시지**: 열 안에서 전체 너비. 텍스트에는 \`whitespace-pre-wrap\`을 사용합니다.

### 컴포넌트 분리 예시

\`\`\`tsx
<ChatCard>
  <ChatHeader status={status} />
  <ChatTranscript messages={messages} />
  <ChatComposer onSubmit={sendMessage} onStop={stop} />
</ChatCard>
\`\`\`

### v1에서 피할 점

1. **전송 로직을 UI에 직접 넣기** — 스크립트나 데모 전송은 공유 컴포넌트가 아니라 예제 옆에 두세요.
2. **고정 높이 대화 목록에 \`overflow-hidden\`이 없음** — 부모는 잘라 내고, 자식은 스크롤해야 합니다. 그렇지 않으면 입력창이 밀립니다.
3. **스크롤러에 ref나 자동 스크롤 플래그가 없음** — 긴 답변은 사용자가 위로 스크롤하기 전까지 맨 아래에 붙어 있어야 합니다.

### 다음 단계

먼저 일반 \`whitespace-pre-wrap\` 텍스트로 간격과 스크롤을 확인하세요. 대화 목록이 자연스러워지면, 필요할 때 도우미 텍스트를 더 풍부한 렌더러로 바꿀 수 있습니다.

자동 스크롤과 수동으로 맨 아래 이동하는 방식의 차이도 이어서 설명해 드릴까요?`
  )
  .user(
    "답장이 짧다가 다음이 아주 길면 메시지 간격은 어떻게 되나요?"
  )
  .sleep(2000)
  .assistant(
    `좋은 질문입니다. 세로 간격은 개별 말풍선이 아니라 스크롤 영역이 가져야 합니다.

메시지 목록에 \`gap-4\`나 \`gap-6\`처럼 일정한 \`gap\`을 두면 짧은 메시지와 긴 메시지가 같은 간격으로 놓입니다. 여러 문단의 도우미 답변은 줄바꿈마다 나누지 말고 하나의 말풍선에 담으세요. 그렇지 않으면 훑어볼 때 대화가 끊겨 보입니다.

긴 답변이 스트리밍될 때는 사용자가 위로 스크롤하기 전까지 \`MessageScroller autoScroll\`로 화면을 맨 아래에 고정하세요. 이미 다른 곳을 보고 있다면 읽는 도중에 끌어내리지 말고, 맨 아래로 이동하는 버튼을 보여 주면 됩니다.

v1에는 이 정도면 충분합니다. 차이 애니메이션이나 문단별 페이드인은 기본 스크롤과 입력창 배치가 실제 기기에서 잘 동작하는지 확인한 뒤에 해도 됩니다.`
  )
  .user("감사합니다. 도움이 됐습니다.")
  .sleep(1000)
  .assistant(
    "도움이 되어 기쁩니다. 데모를 계속하려면 메시지를 보내 주세요."
  )

const initialMessages = chat.get(0)
const transport = chat.transport({
  delayMs: 10,
})

function MessageScrollerDemo() {
  const { messages, sendMessage, status, stop } = useChat({
    messages: initialMessages,
    transport,
  })
  const nextMessage = chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!nextMessage || isBusy) {
      return
    }

    void sendMessage(nextMessage)
  }

  return (
    <Example title="채팅">
      <Card className="h-140 w-full">
        <CardHeader>
          <CardTitle>오늘 무엇을 도와드릴까요?</CardTitle>
          <CardDescription>
            상태:{" "}
            {status === "submitted"
              ? "전송 중"
              : status === "streaming"
                ? "생성 중"
                : status === "error"
                  ? "오류"
                  : "준비"}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 overflow-hidden p-0">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="p-(--card-spacing)">
                  {messages.map((message) => (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <Message
                        align={message.role === "user" ? "end" : "start"}
                      >
                        <MessageContent>
                          {message.parts.map((part, index) => {
                            if (part.type !== "text") {
                              return null
                            }

                            return (
                              <Bubble
                                key={`${message.id}-${index}`}
                                variant={
                                  message.role === "user" ? "default" : "muted"
                                }
                              >
                                <BubbleContent className="whitespace-pre-wrap">
                                  {part.text}
                                </BubbleContent>
                              </Bubble>
                            )
                          })}
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                  {status === "submitted" ? (
                    <MessageScrollerItem scrollAnchor={false}>
                      <Marker role="status">
                        <MarkerIcon>
                          <Spinner />
                        </MarkerIcon>
                        <MarkerContent>생각 중...</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  ) : null}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleFormSubmit} className="w-full" id="chat-form">
            <InputGroup>
              <InputGroupTextarea
                placeholder="무엇이든 물어보세요..."
                className="h-10 min-h-10 overflow-y-auto"
                value={
                  isBusy ? "" : nextMessage ? getMessageText(nextMessage) : ""
                }
                readOnly
              />
              <InputGroupAddon align="block-end" className="p-2">
                <InputGroupButton
                  variant="default"
                  size="icon-sm"
                  type="submit"
                  disabled={!nextMessage || isBusy}
                  className="ml-auto data-[hidden=true]:hidden"
                  data-hidden={isBusy}
                >
                  <ArrowUpIcon
                  />
                  <span className="sr-only">보내기</span>
                </InputGroupButton>
                <InputGroupButton
                  size="icon-sm"
                  type="button"
                  data-hidden={!isBusy}
                  className="ml-auto data-[hidden=true]:hidden"
                  onClick={() => stop()}
                >
                  <StopCircleIcon
                  />
                  <span className="sr-only">중지</span>
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </CardFooter>
      </Card>
    </Example>
  )
}
