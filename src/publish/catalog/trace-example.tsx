"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"
import {
  isToolUIPart,
  lastAssistantMessageIsCompleteWithApprovalResponses,
  type UIDataTypes,
  type UIMessage,
} from "ai"

import { createChat } from "@/lib/ai"
import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Message, MessageContent } from "@/components/ui/message"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { ChevronRightIcon, ArrowUpRightIcon, BrainIcon, SearchIcon, FileTextIcon, FileSearchIcon, TerminalIcon, SunIcon, BookOpenIcon, LinkIcon, GlobeIcon } from "lucide-react"

const REASONING = `The user wants to know why the checkout deploy is slow, so I should start from the build log instead of guessing.

The install and compile steps finish in under a minute. Image optimization takes almost four, and it runs on every deploy because the cache key includes the commit hash.

Keying the cache on the lockfile and the image directory should let most deploys skip that step entirely.`

export default function TraceExample() {
  return (
    <ExampleWrapper>
      <TraceChat />
      <TraceRows />
      <TraceToolCalls />
      <TraceReasoning />
      <TraceChainOfThought />
      <TraceTask />
      <TraceSources />
      <TraceTurn />
    </ExampleWrapper>
  )
}

type ChatbotMessage = UIMessage<
  unknown,
  UIDataTypes,
  {
    getWeather: {
      input: { city: string }
      output: { location: string; temperature: number; condition: string }
    }
    searchWikipedia: {
      input: { query: string }
      output: { results: { title: string; url: string }[] }
    }
    fetchPage: {
      input: { url: string }
      output: { status: number; title: string; excerpt: string }
    }
    readFile: {
      input: { path: string }
      output: { path: string; content: string }
    }
    runCommand: {
      input: { command: string }
      output: { stdout: string }
    }
  }
>

type ChatbotPart = ChatbotMessage["parts"][number]

type ReasoningPart = Extract<ChatbotPart, { type: "reasoning" }>

type ToolPart = Extract<ChatbotPart, { toolCallId: string }>

type ApprovalResponse = { id: string; approved: boolean }

const README = `# Acme Chat

A chat app built with Next.js and the AI SDK.

## Getting started

pnpm install
pnpm dev

## Chat route

app/api/chat/route.ts streams responses through the AI Gateway.
Set AI_GATEWAY_API_KEY in .env.local.`

const chatbot = createChat<ChatbotMessage>()
  .user("리스본과 도쿄 날씨는 어떤가요?")
  .sleep(800)
  .assistant(({ writer }) => {
    writer.reasoning(
      "두 도시의 날씨를 원합니다. 둘 다 확인한 뒤 한 문장으로 비교하겠습니다."
    )
    writer
      .tool("getWeather", { input: { city: "리스본" } })
      .sleep(1200)
      .output({
        location: "포르투갈 리스본",
        temperature: 18,
        condition: "대체로 맑음",
      })
    writer
      .tool("getWeather", { input: { city: "도쿄" } })
      .sleep(600)
      .output({
        location: "일본 도쿄",
        temperature: 26,
        condition: "맑음",
      })
    writer.text(
      "리스본은 18°C로 대체로 맑습니다. 도쿄는 맑은 하늘 아래 26°C로 더 따뜻합니다."
    )
  })
  .user("위키백과에서 보이저 탐사선을 찾아 출처와 함께 요약하세요.")
  .sleep(800)
  .assistant(({ writer }) => {
    writer.reasoning(
      "위키백과 검색부터 하세요. 보이저 1호 문서에 현재 위치가 있습니다."
    )
    writer
      .tool("searchWikipedia", { input: { query: "보이저 탐사선" } })
      .sleep(1000)
      .output({
        results: [
          {
            title: "보이저 계획",
            url: "https://en.wikipedia.org/wiki/Voyager_program",
          },
          {
            title: "보이저 1호",
            url: "https://en.wikipedia.org/wiki/Voyager_1",
          },
          {
            title: "보이저 2호",
            url: "https://en.wikipedia.org/wiki/Voyager_2",
          },
        ],
      })
    writer
      .tool("fetchPage", {
        input: { url: "https://en.wikipedia.org/wiki/Voyager_1" },
      })
      .sleep(900)
      .output({
        status: 200,
        title: "보이저 1호 - 위키백과",
        excerpt:
          "보이저 1호는 1977.09.05 NASA가 발사한 우주 탐사선입니다. 지구에서 가장 멀리 있는 인공물입니다.",
      })
    writer.text(
      "NASA는 1977년 외행성을 조사하려고 보이저 탐사선 둘을 발사했습니다. 둘 다 성간 공간에 도달했고, 보이저 1호는 지구에서 가장 멀리 있는 인공물입니다."
    )
    writer.sourceUrl({
      url: "https://en.wikipedia.org/wiki/Voyager_program",
      title: "보이저 계획",
    })
    writer.sourceUrl({
      url: "https://en.wikipedia.org/wiki/Voyager_1",
      title: "보이저 1호",
    })
  })
  .user("README와 변경 기록을 읽은 다음 Node 버전을 확인하세요.")
  .sleep(800)
  .assistant(({ writer }) => {
    writer.reasoning(
      "먼저 두 파일을 읽으세요. 명령을 실행하려면 사용자 승인이 필요합니다."
    )
    writer
      .tool("readFile", { input: { path: "README.md" } })
      .sleep(700)
      .output({ path: "README.md", content: README })
    writer
      .tool("readFile", { input: { path: "CHANGELOG.md" } })
      .sleep(500)
      .error("ENOENT: 파일이나 디렉터리가 없습니다. 'CHANGELOG.md'를 열 수 없습니다")
    writer.tool("runCommand", {
      input: { command: "node --version" },
      needsApproval: true,
      output: { stdout: "v24.18.0" },
    })
  })
  .assistant(({ writer, toolCall }) => {
    writer.text(
      toolCall?.approved
        ? "README에는 설정과 채팅 경로가 있습니다. 변경 기록은 없습니다. 이 프로젝트는 Node v24.18.0에서 실행됩니다."
        : "README에는 설정과 채팅 경로가 있습니다. 변경 기록은 없습니다. 명령은 실행하지 않았습니다."
    )
  })

const chatbotTransport = chatbot.transport({ delayMs: 20 })

function TraceChat() {
  const {
    messages,
    sendMessage,
    setMessages,
    status,
    addToolApprovalResponse,
  } = useChat<ChatbotMessage>({
    messages: chatbot.get(0),
    transport: chatbotTransport,
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
  })
  const nextMessage = chatbot.next(messages)
  const isBusy = status === "submitted" || status === "streaming"
  const lastMessage = messages.at(-1)

  function handleClick() {
    if (nextMessage) {
      void sendMessage(nextMessage)
      return
    }

    setMessages(chatbot.get(0))
  }

  return (
    <Example title="채팅" containerClassName="md:col-span-2">
      <div className="flex min-h-96 w-full max-w-xl flex-col gap-6 text-sm">
        {messages.map((message) => (
          <ChatbotMessageItem
            key={message.id}
            message={message}
            isStreaming={isBusy && message.id === lastMessage?.id}
            onApprovalResponse={(response) =>
              void addToolApprovalResponse(response)
            }
          />
        ))}
        {status === "submitted" && (
          <Trace>
            <ActivityRow
              status="running"
              icon={<BrainGlyph />}
              title="생각 중"
            />
          </Trace>
        )}
        <Button
          variant="outline"
          size="sm"
          className="mt-auto self-start"
          disabled={isBusy}
          onClick={handleClick}
        >
          {nextMessage ? "메시지 보내기" : "초기화"}
        </Button>
      </div>
    </Example>
  )
}

function ChatbotMessageItem({
  message,
  isStreaming,
  onApprovalResponse,
}: {
  message: ChatbotMessage
  isStreaming: boolean
  onApprovalResponse: (response: ApprovalResponse) => void
}) {
  if (message.role === "user") {
    return (
      <Message align="end">
        <MessageContent>
          <Bubble align="end" variant="muted">
            <BubbleContent>
              {message.parts
                .map((part) => (part.type === "text" ? part.text : ""))
                .join("")}
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    )
  }

  const { runs, sources } = groupParts(message.parts)

  return (
    <Message align="start">
      <MessageContent className="gap-3">
        {runs.map((run) => {
          if (run.type === "text") {
            return (
              <p key={run.key} className="leading-relaxed">
                {run.text}
              </p>
            )
          }

          if (run.type === "approval") {
            return (
              <ToolApproval
                key={run.key}
                part={run.part}
                onApprovalResponse={onApprovalResponse}
              />
            )
          }

          return (
            <Trace key={run.key}>
              {run.parts.map((part, index) =>
                part.type === "reasoning" ? (
                  <ReasoningActivity
                    key={`reasoning-${index}`}
                    part={part}
                    isStreaming={isStreaming}
                  />
                ) : (
                  <ToolActivity
                    key={part.toolCallId}
                    part={part}
                    isStreaming={isStreaming}
                  />
                )
              )}
            </Trace>
          )
        })}
        {!isStreaming && sources.length > 0 && (
          <Trace>
            <ActivityRow
              icon={<LinkGlyph />}
              title={`Used ${sources.length} sources`}
            >
              <Trace>
                {sources.map((source) => (
                  <LinkActivity
                    key={source.url}
                    href={source.url}
                    title={source.title ?? source.url}
                  />
                ))}
              </Trace>
            </ActivityRow>
          </Trace>
        )}
      </MessageContent>
    </Message>
  )
}

// Each run of reasoning and tool parts becomes one group. A text part or a
// pending approval ends the run. Sources are shown once at the end.
function groupParts(parts: ChatbotPart[]) {
  const runs: (
    | { type: "text"; key: string; text: string }
    | { type: "approval"; key: string; part: ToolPart }
    | { type: "activity"; key: string; parts: (ReasoningPart | ToolPart)[] }
  )[] = []
  const sources: Extract<ChatbotPart, { type: "source-url" }>[] = []

  parts.forEach((part, index) => {
    const last = runs.at(-1)

    if (part.type === "source-url") {
      if (!sources.some((source) => source.url === part.url)) {
        sources.push(part)
      }
      return
    }

    if (part.type === "text") {
      if (last?.type === "text") {
        last.text += part.text
      } else if (part.text.trim()) {
        runs.push({ type: "text", key: `text-${index}`, text: part.text })
      }
      return
    }

    if (isToolUIPart(part) && part.state === "approval-requested") {
      runs.push({ type: "approval", key: part.toolCallId, part })
      return
    }

    if (part.type === "reasoning" || isToolUIPart(part)) {
      if (last?.type === "activity") {
        last.parts.push(part)
      } else {
        runs.push({ type: "activity", key: `activity-${index}`, parts: [part] })
      }
    }
  })

  return { runs, sources }
}

function ReasoningActivity({
  part,
  isStreaming,
}: {
  part: ReasoningPart
  isStreaming: boolean
}) {
  const running = isStreaming && part.state === "streaming"
  const text = part.text.trim()
  const [open, setOpen] = React.useState<boolean>()

  if (!text) {
    return (
      <ActivityRow
        status={running ? "running" : undefined}
        icon={<BrainGlyph />}
        title={running ? "생각 중" : "생각"}
      />
    )
  }

  return (
    <TraceCollapsible open={open ?? running} onOpenChange={setOpen}>
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceIcon>
            <BrainGlyph />
          </TraceIcon>
          <TraceTitle>{running ? "생각 중" : "생각"}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function ToolActivity({
  part,
  isStreaming,
}: {
  part: ToolPart
  isStreaming: boolean
}) {
  const props = { part, isStreaming }

  switch (part.type) {
    case "tool-getWeather": {
      const city = part.input?.city

      return (
        <ToolRow
          {...props}
          icon={<SunGlyph />}
          title={{
            running: `Getting weather for ${city}`,
            done: `Got weather for ${city}`,
            failed: `Couldn't get weather for ${city}`,
          }}
        >
          {part.state === "output-available" && (
            <ToolInputOutput
              input={part.input}
              output={`${part.output.location}\n${part.output.temperature}°C, ${part.output.condition}`}
            />
          )}
        </ToolRow>
      )
    }

    case "tool-searchWikipedia": {
      const query = part.input?.query

      return (
        <ToolRow
          {...props}
          icon={<BookGlyph />}
          title={{
            running: `Searching Wikipedia for “${query}”`,
            done: `Searched Wikipedia for “${query}”`,
            failed: `Couldn't search Wikipedia for “${query}”`,
          }}
        >
          {part.state === "output-available" && (
            <Trace>
              {part.output.results.map((result) => (
                <LinkActivity
                  key={result.url}
                  href={result.url}
                  title={result.title}
                />
              ))}
            </Trace>
          )}
        </ToolRow>
      )
    }

    case "tool-fetchPage": {
      const url = part.input?.url?.replace(/^https?:\/\//, "")

      return (
        <ToolRow
          {...props}
          icon={<GlobeGlyph />}
          title={{
            running: `Fetching ${url}`,
            done: `Fetched ${url}`,
            failed: `Couldn't fetch ${url}`,
          }}
        >
          {part.state === "output-available" && (
            <ToolInputOutput
              input={part.input}
              output={`HTTP ${part.output.status} · ${part.output.title}\n\n${part.output.excerpt}`}
            />
          )}
        </ToolRow>
      )
    }

    case "tool-readFile": {
      if (part.state === "output-available") {
        return (
          <FileActivity path={part.output.path} content={part.output.content} />
        )
      }

      const path = part.input?.path

      return (
        <ToolRow
          {...props}
          icon={<FileGlyph />}
          title={{
            running: `Reading ${path}`,
            done: `Read ${path}`,
            failed: `Couldn't read ${path}`,
          }}
        />
      )
    }

    case "tool-runCommand": {
      const command = part.input?.command

      return (
        <ToolRow
          {...props}
          icon={<TerminalGlyph />}
          title={{
            running: `Running ${command}`,
            done: `Ran ${command}`,
            failed: `Couldn't run ${command}`,
            denied: `Denied ${command}`,
          }}
        >
          {part.state === "output-available" && (
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                {part.output.stdout}
              </CodeBlockContent>
            </CodeBlock>
          )}
        </ToolRow>
      )
    }

    default:
      return null
  }
}

// Maps a tool part's state to a row. `children` is what the finished row
// expands to show.
function ToolRow({
  part,
  isStreaming,
  icon,
  title,
  children,
}: {
  part: ToolPart
  isStreaming: boolean
  icon: React.ReactNode
  title: {
    running: string
    done: string
    failed: string
    denied?: string
  }
  children?: React.ReactNode
}) {
  const running = isStreaming ? "running" : undefined
  const denied = title.denied ?? `Denied: ${title.running}`

  switch (part.state) {
    case "input-streaming":
    case "input-available":
      return <ActivityRow status={running} icon={icon} title={title.running} />
    case "approval-requested":
      // A pending approval renders outside Trace, as ToolApproval.
      return null
    case "approval-responded":
      return part.approval.approved ? (
        <ActivityRow status={running} icon={icon} title={title.running} />
      ) : (
        <ActivityRow icon={icon} title={denied} />
      )
    case "output-denied":
      return <ActivityRow icon={icon} title={denied} />
    case "output-error":
      return (
        <ActivityRow status="error" icon={icon} title={title.failed}>
          <CodeBlock size="sm" variant="destructive">
            <CodeBlockContent wrap className="max-h-64">
              {part.errorText}
            </CodeBlockContent>
          </CodeBlock>
        </ActivityRow>
      )
    case "output-available":
      return (
        <ActivityRow icon={icon} title={title.done}>
          {children}
        </ActivityRow>
      )
  }
}

// Static when there is nothing to show, expandable otherwise.
function ActivityRow({
  status,
  icon,
  title,
  children,
}: {
  status?: "running" | "error"
  icon: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
}) {
  if (!children) {
    return (
      <TraceLine status={status}>
        <TraceIcon>{icon}</TraceIcon>
        <TraceTitle>{title}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={status}>
          <TraceIcon>{icon}</TraceIcon>
          <TraceTitle>{title}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>{children}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

// A pending approval is a prompt, not activity, so it is an Item. Once
// answered, the tool part renders as a Trace row again.
function ToolApproval({
  part,
  onApprovalResponse,
}: {
  part: ToolPart
  onApprovalResponse: (response: ApprovalResponse) => void
}) {
  if (part.state !== "approval-requested" || part.type !== "tool-runCommand") {
    return null
  }

  const id = part.approval.id

  return (
    <Item variant="outline" size="sm">
      <ItemMedia variant="icon">
        <TerminalGlyph />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Run {part.input.command}?</ItemTitle>
        <ItemDescription>명령은 이 프로젝트에서 실행됩니다.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onApprovalResponse({ id, approved: false })}
        >
          거부
        </Button>
        <Button
          size="sm"
          onClick={() => onApprovalResponse({ id, approved: true })}
        >
          승인
        </Button>
      </ItemActions>
    </Item>
  )
}

function LinkActivity({ href, title }: { href: string; title: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      <TraceLine>
        <TraceIcon>
          <GlobeGlyph />
        </TraceIcon>
        <TraceTitle>
          {title}
          <span className="sr-only"> (새 탭에서 열림)</span>
        </TraceTitle>
        <TraceIcon>
          <ArrowUpRightGlyph />
        </TraceIcon>
      </TraceLine>
    </a>
  )
}

function FileActivity({ path, content }: { path: string; content: string }) {
  return (
    <Sheet>
      <SheetTrigger>
        <TraceLine>
          <TraceIcon>
            <FileGlyph />
          </TraceIcon>
          <TraceTitle>Read {path}</TraceTitle>
          <TraceIcon>
            <ChevronRightGlyph />
          </TraceIcon>
        </TraceLine>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="font-mono">{path}</SheetTitle>
          <SheetDescription>
            {content.split("\n").length} lines
          </SheetDescription>
        </SheetHeader>
        <CodeBlock className="mx-4 mb-4 min-h-0 w-auto flex-1">
          <CodeBlockContent wrap>{content}</CodeBlockContent>
        </CodeBlock>
      </SheetContent>
    </Sheet>
  )
}

function ToolInputOutput({
  input,
  output,
}: {
  input: unknown
  output: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>입력</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap className="max-h-64">
          {JSON.stringify(input)}
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>출력</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap className="max-h-64">
          {output}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  )
}

function TraceRows() {
  return (
    <Example title="행">
      <Trace className="max-w-md">
        <TraceLine status="running">
          <TraceIcon>
            <FileSearchGlyph />
          </TraceIcon>
          <TraceTitle>파일 52개 살펴보는 중</TraceTitle>
        </TraceLine>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>node --version 실행</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                v24.18.0
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <a href="#rows">
          <TraceLine>
            <TraceIcon>
              <FileGlyph />
            </TraceIcon>
            <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
            <TraceIcon>
              <ChevronRightGlyph />
            </TraceIcon>
          </TraceLine>
        </a>
        <Sheet>
          <SheetTrigger>
            <TraceLine>
              <TraceIcon>
                <FileSearchGlyph />
              </TraceIcon>
              <TraceTitle>파일 4개를 살펴봤습니다</TraceTitle>
              <TraceIcon>
                <ChevronRightGlyph />
              </TraceIcon>
            </TraceLine>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>파일 4개를 살펴봤습니다</SheetTitle>
              <SheetDescription>
                답을 준비하면서 읽은 파일입니다.
              </SheetDescription>
            </SheetHeader>
            <ul className="flex flex-col gap-2 px-4 font-mono text-xs">
              <li>apps/v4/lib/docs.ts</li>
              <li>apps/v4/lib/components.ts</li>
              <li>apps/v4/next.config.mjs</li>
              <li>apps/v4/package.json</li>
            </ul>
          </SheetContent>
        </Sheet>
        <Dialog>
          <DialogTrigger>
            <TraceLine>
              <TraceIcon>
                <GlobeGlyph />
              </TraceIcon>
              <TraceTitle>캐시 키를 웹에서 검색했습니다</TraceTitle>
              <TraceIcon>
                <ChevronRightGlyph />
              </TraceIcon>
            </TraceLine>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>캐시 키를 웹에서 검색했습니다</DialogTitle>
              <DialogDescription>
                응답에 결과 세 가지를 사용했습니다.
              </DialogDescription>
            </DialogHeader>
            <ul className="flex flex-col gap-2 text-sm">
              <li>빌드 결과 캐시</li>
              <li>이미지 최적화 참고</li>
              <li>배포 훅과 캐시 키</li>
            </ul>
          </DialogContent>
        </Dialog>
      </Trace>
    </Example>
  )
}

function TraceToolCalls() {
  return (
    <Example title="도구 호출">
      <Trace className="max-w-md">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine status="running">
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>npm --version 실행 중</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                $ npm --version
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <GlobeGlyph />
              </TraceIcon>
              <TraceTitle>
                앱 시작과 설치 방법을 웹에서 검색했습니다
              </TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">example.com/docs/install</Badge>
            <Badge variant="secondary">example.com/blog/getting-started</Badge>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceLine>
          <TraceIcon>
            <SearchGlyph />
          </TraceIcon>
          <TraceTitle>minimumReleaseAge를 검색했습니다</TraceTitle>
        </TraceLine>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>node --version 실행</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent
                wrap
              >{`$ node --version\nv24.18.0`}</CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine status="error">
              <TraceIcon>
                <TerminalGlyph />
              </TraceIcon>
              <TraceTitle>pnpm --version 실행에 실패했습니다</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm" variant="destructive">
              <CodeBlockContent wrap className="max-h-64">
                command not found: pnpm
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </Example>
  )
}

const chat = createChat()
  .user("결제 배포가 왜 이렇게 느린가요?")
  .assistant(({ writer }) => {
    writer.reasoning(REASONING, { delayMs: 60 })
    writer.sleep(400)
    writer.text(
      "이미지 최적화가 병목입니다. 캐시 키에 커밋 해시가 들어 있어 배포마다 다시 실행됩니다. 잠금 파일과 이미지 폴더를 키로 쓰세요."
    )
  })

const initialMessages = chat.get(0)
const transport = chat.transport({
  delayMs: 20,
})

function ThinkingTrace({ text, running }: { text: string; running: boolean }) {
  const [open, setOpen] = React.useState<boolean>()

  return (
    <TraceCollapsible
      open={open ?? (running && text.length > 0)}
      onOpenChange={setOpen}
    >
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceTitle>{running ? "생각 중" : "생각"}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="whitespace-pre-wrap">
        {text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function TraceReasoning() {
  const { messages, sendMessage, setMessages, status } = useChat({
    messages: initialMessages,
    transport,
  })
  const nextMessage = chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  function handleClick() {
    if (nextMessage) {
      void sendMessage(nextMessage)
      return
    }

    setMessages(initialMessages)
  }

  return (
    <Example title="추론">
      <div className="flex w-full max-w-md flex-col gap-8">
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceTitle>12초 동안 생각했습니다</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent className="whitespace-pre-wrap">
            {REASONING}
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <div className="flex min-h-80 flex-col gap-4 border-t pt-8">
          {messages.map((message) => {
            const live = status === "streaming" && message === messages.at(-1)
            const runs: { trace: boolean; parts: typeof message.parts }[] = []

            for (const part of message.parts) {
              const trace = part.type === "reasoning"

              if (!trace && part.type !== "text") {
                continue
              }

              const last = runs.at(-1)

              if (last?.trace === trace) {
                last.parts.push(part)
              } else {
                runs.push({ trace, parts: [part] })
              }
            }

            return (
              <React.Fragment key={message.id}>
                {runs.map((run, runIndex) =>
                  run.trace ? (
                    <Trace key={runIndex}>
                      {run.parts.map((part, index) =>
                        part.type === "reasoning" ? (
                          <ThinkingTrace
                            key={index}
                            text={part.text}
                            running={live && part.state === "streaming"}
                          />
                        ) : null
                      )}
                    </Trace>
                  ) : (
                    run.parts.map((part, index) =>
                      part.type === "text" ? (
                        <p
                          key={`${runIndex}-${index}`}
                          className={
                            message.role === "user"
                              ? "text-sm font-medium"
                              : "text-sm leading-relaxed"
                          }
                        >
                          {part.text}
                        </p>
                      ) : null
                    )
                  )
                )}
              </React.Fragment>
            )
          })}
          <Button
            variant="outline"
            size="sm"
            className="mt-auto self-start"
            disabled={isBusy}
            onClick={handleClick}
          >
            {nextMessage ? "메시지 보내기" : "초기화"}
          </Button>
        </div>
      </div>
    </Example>
  )
}

function TraceChainOfThought() {
  return (
    <Example title="사고 과정">
      <TraceCollapsible className="max-w-md" defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="running">
            <TraceTitle>느린 배포를 살펴보는 중</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <SearchGlyph />
                  </TraceIcon>
                  <TraceTitle>결제 빌드 로그를 검색했습니다</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="flex flex-wrap gap-1.5">
                <Badge variant="secondary">vercel.com</Badge>
                <Badge variant="secondary">github.com</Badge>
                <Badge variant="secondary">nextjs.org</Badge>
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <FileGlyph />
                  </TraceIcon>
                  <TraceTitle>최근 배포 12건을 읽었습니다</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                이미지 최적화는 배포마다 거의 4분이 걸립니다. 다른 단계는 1분 안에 끝납니다.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine status="running">
                  <TraceIcon>
                    <SearchGlyph />
                  </TraceIcon>
                  <TraceTitle>캐시 키를 검색하는 중</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <CodeBlock size="sm">
                  <CodeBlockContent wrap className="max-h-64">
                    캐시 키 이미지 최적화
                  </CodeBlockContent>
                </CodeBlock>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function TraceTask() {
  return (
    <Example title="작업">
      <TraceCollapsible className="max-w-md" defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>프로젝트 파일을 찾았습니다</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <SearchGlyph />
              </TraceIcon>
              <TraceTitle>app/page.tsx를 검색했습니다</TraceTitle>
            </TraceLine>
            <a href="#task">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>Read app/page.tsx</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
            <TraceLine>
              <TraceIcon>
                <FileSearchGlyph />
              </TraceIcon>
              <TraceTitle>파일 52개를 살펴봤습니다</TraceTitle>
            </TraceLine>
            <a href="#task">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>Read app/layout.tsx</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

const SOURCES = [
  {
    title: "빌드 결과 캐시 | example.com",
    href: "https://example.com/docs/caching",
  },
  {
    title: "이미지 최적화 참고 | example.com",
    href: "https://example.com/docs/images",
  },
  {
    title: "배포 훅과 캐시 키 | example.com",
    href: "https://example.com/docs/deploy-hooks",
  },
]

function TraceSources() {
  return (
    <Example title="출처">
      <TraceCollapsible className="max-w-md" defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>Used {SOURCES.length} sources</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            {SOURCES.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noreferrer"
              >
                <TraceLine>
                  <TraceIcon>
                    <GlobeGlyph />
                  </TraceIcon>
                  <TraceTitle>
                    {source.title}
                    <span className="sr-only"> (새 탭에서 열림)</span>
                  </TraceTitle>
                  <TraceIcon>
                    <ArrowUpRightGlyph />
                  </TraceIcon>
                </TraceLine>
              </a>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function TraceTurn() {
  return (
    <Example title="전체 턴" containerClassName="md:col-span-2">
      <TraceCollapsible className="max-w-md" defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceTitle>2분 4초 작업, 명령 1개 실패</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted className="flex flex-col gap-2">
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <BrainGlyph />
                  </TraceIcon>
                  <TraceTitle>12초 동안 생각했습니다</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent className="whitespace-pre-wrap">
                {REASONING}
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <TerminalGlyph />
                  </TraceIcon>
                  <TraceTitle>명령 3개 실행, 1개 실패</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent keepMounted>
                <Trace>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine>
                        <TraceIcon>
                          <TerminalGlyph />
                        </TraceIcon>
                        <TraceTitle>node --version 실행</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock size="sm">
                        <CodeBlockContent wrap className="max-h-64">
                          v24.18.0
                        </CodeBlockContent>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                  <TraceLine>
                    <TraceIcon>
                      <TerminalGlyph />
                    </TraceIcon>
                    <TraceTitle>Ran mkdir -p dist</TraceTitle>
                  </TraceLine>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine status="error">
                        <TraceIcon>
                          <TerminalGlyph />
                        </TraceIcon>
                        <TraceTitle>pnpm --version 실행에 실패했습니다</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock size="sm" variant="destructive">
                        <CodeBlockContent wrap className="max-h-64">
                          command not found: pnpm
                        </CodeBlockContent>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
          <p>Node is installed and pnpm is not. Reading the docs config.</p>
          <Trace>
            <a href="#whole-turn">
              <TraceLine>
                <TraceIcon>
                  <FileGlyph />
                </TraceIcon>
                <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
                <TraceIcon>
                  <ChevronRightGlyph />
                </TraceIcon>
              </TraceLine>
            </a>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Example>
  )
}

function ChevronRightGlyph() {
  return (
    <ChevronRightIcon
    />
  )
}

function ArrowUpRightGlyph() {
  return (
    <ArrowUpRightIcon
    />
  )
}

function BrainGlyph() {
  return (
    <BrainIcon
    />
  )
}

function SearchGlyph() {
  return (
    <SearchIcon
    />
  )
}

function FileGlyph() {
  return (
    <FileTextIcon
    />
  )
}

function FileSearchGlyph() {
  return (
    <FileSearchIcon
    />
  )
}

function TerminalGlyph() {
  return (
    <TerminalIcon
    />
  )
}

function SunGlyph() {
  return (
    <SunIcon
    />
  )
}

function BookGlyph() {
  return (
    <BookOpenIcon
    />
  )
}

function LinkGlyph() {
  return (
    <LinkIcon
    />
  )
}

function GlobeGlyph() {
  return (
    <GlobeIcon
    />
  )
}
