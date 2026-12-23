import * as React from "react"
import {
  Streamdown,
  useIsCodeFenceIncomplete,
  type ExtraProps,
} from "streamdown"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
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
import { Message, MessageContent } from "@/components/ui/message"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { TerminalIcon, FileCodeIcon, WrapTextIcon, DownloadIcon, ChevronDownIcon } from "lucide-react"

const build = `$ pnpm build
> next build

   ▲ Next.js 16.0.0
   최적화된 프로덕션 빌드를 만드는 중...
 ✓ 4.2초에 컴파일했습니다
 ✓ 정적 페이지 생성 (12/12)

경로 (앱)                  크기  첫 로드 JS
┌ ○ /                    1.9 kB         112 kB
├ ○ /_not-found           993 B         103 kB
└ ƒ /api/chat             141 B         102 kB`

const install = `$ pnpm add ai @ai-sdk/react zod
Progress: resolved 412, reused 398, downloaded 14, added 14, done
의존성:
+ @ai-sdk/react 3.0.12
+ ai 6.0.12
+ zod 4.1.12
pnpm v10.18.0으로 2.8초 만에 완료`

const error = `TypeError: undefined의 'map' 속성을 읽을 수 없습니다
    at MessageList (components/message-list.tsx:18:22)
    at renderWithHooks (react-dom.development.js:16305:18)
    at mountIndeterminateComponent (react-dom.development.js:20069:13)`

const source = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`

const chat = `"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Chat() {
  const [input, setInput] = React.useState("")
  const { messages, sendMessage, status } = useChat()

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id}>
          {message.parts.map((part, index) =>
            part.type === "text" ? <p key={index}>{part.text}</p> : null
          )}
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          sendMessage({ text: input })
          setInput("")
        }}
      >
        <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="무엇이든 물어보세요" />
        <Button disabled={status !== "ready"}>보내기</Button>
      </form>
    </div>
  )
}`

const diff = [
  { variant: "default", text: "export function Greeting({ name }: Props) {" },
  { variant: "removed", text: "  return <p>Hello, {name}</p>" },
  {
    variant: "added",
    text: '  return <p className="text-sm">안녕하세요, {name}님!</p>',
  },
  { variant: "default", text: "}" },
] as const

const log = Array.from(
  { length: 40 },
  (_, index) =>
    `[${String(index + 1).padStart(2, "0")}] GET /api/chat 200 in ${12 + ((index * 7) % 40)}ms`
).join("\n")

export default function CodeBlockExample() {
  return (
    <ExampleWrapper className="md:grid-cols-1">
      <CodeBlockPlain />
      <CodeBlockWrap />
      <CodeBlockLineNumbers />
      <CodeBlockWithHeader />
      <CodeBlockWithActions />
      <CodeBlockDestructive />
      <CodeBlockDiff />
      <CodeBlockHighlightedLines />
      <CodeBlockHeight />
      <CodeBlockShowMore />
      <CodeBlockShowMoreScroll />
      <CodeBlockHighlighted />
      <CodeBlockEmpty />
      <CodeBlockTrace />
      <CodeBlockTypeset />
      <CodeBlockWrapLineNumbers />
      <CodeBlockStartLine />
      <CodeBlockDiffWrap />
      <CodeBlockHeaderEdges />
      <CodeBlockSmallest />
      <CodeBlockStreamed />
      <CodeBlockMarkdown />
      <CodeBlockLanguages />
      <CodeBlockInCard />
      <CodeBlockInMessage />
      <CodeBlockTabs />
      <CodeBlockRtl />
    </ExampleWrapper>
  )
}

function CodeBlockPlain() {
  return (
    <Example title="일반">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <CodeBlock>
            <CodeBlockContent>{build}</CodeBlockContent>
          </CodeBlock>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <CodeBlock size="sm">
            <CodeBlockContent>{build}</CodeBlockContent>
          </CodeBlock>
        </div>
      </div>
    </Example>
  )
}

function CodeBlockWrap() {
  return (
    <Example title="줄바꿈">
      <CodeBlock>
        <CodeBlockContent wrap>{error}</CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockLineNumbers() {
  const lines = useHighlightedCode(source, "ts")

  return (
    <Example title="줄 번호">
      <CodeBlock>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockHeaderSample({ size }: { size?: "sm" }) {
  return (
    <CodeBlock size={size}>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon
          />
          터미널
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={install} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{install}</CodeBlockContent>
    </CodeBlock>
  )
}

function CodeBlockWithHeader() {
  return (
    <Example title="머리글">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <CodeBlockHeaderSample />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <CodeBlockHeaderSample size="sm" />
        </div>
      </div>
    </Example>
  )
}

function CodeBlockDestructiveSample({ size }: { size?: "sm" }) {
  return (
    <CodeBlock size={size} variant="destructive">
      <CodeBlockHeader>
        <CodeBlockTitle>오류</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={error} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap>{error}</CodeBlockContent>
    </CodeBlock>
  )
}

function CodeBlockDestructive() {
  return (
    <Example title="삭제">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <CodeBlockDestructiveSample />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <CodeBlockDestructiveSample size="sm" />
        </div>
      </div>
    </Example>
  )
}

function CodeBlockDiffSample({
  size,
  lines,
}: {
  size?: "sm"
  lines: React.ReactNode[]
}) {
  return (
    <CodeBlock size={size}>
      <CodeBlockHeader>
        <CodeBlockTitle>components/greeting.tsx</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index} variant={diff[index]?.variant}>
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

function CodeBlockDiff() {
  const lines = useHighlightedCode(
    diff.map((line) => line.text).join("\n"),
    "tsx"
  )

  return (
    <Example title="차이">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <CodeBlockDiffSample lines={lines} />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <CodeBlockDiffSample size="sm" lines={lines} />
        </div>
      </div>
    </Example>
  )
}

function CodeBlockHighlightedLines() {
  const lines = useHighlightedCode(source, "ts")

  return (
    <Example title="강조된 줄">
      <CodeBlock>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine
              key={index}
              variant={index >= 5 && index <= 8 ? "highlighted" : "default"}
            >
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockHeight() {
  return (
    <Example title="높이">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>로그</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={log} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent className="max-h-48 scroll-fade-y">
          {log}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockHighlighted() {
  const lines = useHighlightedCode(source, "ts")

  return (
    <Example title="구문 강조">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon
            />
            app/api/chat/route.ts
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={source} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockEmpty() {
  return (
    <Example title="비어 있음">
      <CodeBlock>
        <CodeBlockContent>{""}</CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockTrace() {
  return (
    <Example title="트레이스">
      <Trace>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <TerminalIcon
                />
              </TraceIcon>
              <TraceTitle>pnpm add ai @ai-sdk/react zod 실행</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm">
              <CodeBlockContent wrap className="max-h-64">
                {install}
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
        <TraceCollapsible defaultOpen>
          <TraceCollapsibleTrigger>
            <TraceLine status="error">
              <TraceIcon>
                <TerminalIcon
                />
              </TraceIcon>
              <TraceTitle>pnpm dev 실행에 실패했습니다</TraceTitle>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <CodeBlock size="sm" variant="destructive">
              <CodeBlockContent wrap className="max-h-64">
                {error}
              </CodeBlockContent>
            </CodeBlock>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
    </Example>
  )
}

function CodeBlockTypeset() {
  const lines = useHighlightedCode(source, "ts")
  const command = useHighlightedCode("pnpm add ai @ai-sdk/react zod", "bash")

  return (
    <Example title="조판">
      <div className="typeset max-w-2xl">
        <h3>응답 스트림</h3>
        <p>
          호출하는 라우트 핸들러를 만드세요 <code>streamText</code> 그리고 스트림을 클라이언트로 반환합니다. <code>useChat</code> 반대편에서 훅이 읽습니다.
        </p>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCodeIcon
              />
              app/api/chat/route.ts
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={source} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            {lines.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
        <p>그다음 라우트가 쓰는 패키지를 설치하세요.</p>
        <CodeBlock>
          <CodeBlockContent>
            {command.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
        <p>
          모델이 텍스트를 받는 대로 보내서, 답이 써지는 동안 화면에 나타납니다.
        </p>
      </div>
    </Example>
  )
}

function CodeBlockWithActions() {
  const [wrap, setWrap] = React.useState(false)
  const lines = useHighlightedCode(source, "ts")

  return (
    <Example title="작업">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>app/api/chat/route.ts</CodeBlockTitle>
          <CodeBlockActions>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="줄바꿈"
              aria-pressed={wrap}
              className="aria-pressed:text-foreground"
              onClick={() => setWrap(!wrap)}
            >
              <WrapTextIcon
              />
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="다운로드"
              onClick={() => download(source, "route.ts")}
            >
              <DownloadIcon
              />
            </Button>
            <CodeBlockCopyButton value={source} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap={wrap} lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function download(code: string, filename: string) {
  const url = URL.createObjectURL(new Blob([code], { type: "text/plain" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function CodeBlockShowMore() {
  const [expanded, setExpanded] = React.useState(false)
  const lines = useHighlightedCode(chat, "tsx")
  const id = React.useId()

  return (
    <Example title="더 보기">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>components/chat.tsx</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={chat} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent
          id={id}
          lineNumbers
          className={
            expanded ? undefined : "max-h-64 scroll-fade-y overflow-y-hidden"
          }
        >
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
        <CodeBlockFooter className="justify-center">
          <Button
            variant="ghost"
            size="xs"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            <ChevronDownIcon className="transition-transform in-aria-expanded:rotate-180 aria-expanded:rotate-180" />
            {expanded ? "접기" : "더 보기"}
          </Button>
        </CodeBlockFooter>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockShowMoreScroll() {
  const [expanded, setExpanded] = React.useState(false)
  const lines = useHighlightedCode(chat, "tsx")
  const id = React.useId()

  return (
    <Example title="최대 높이에서 더 보기">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>components/chat.tsx</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={chat} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent
          id={id}
          lineNumbers
          className={
            expanded
              ? "max-h-96 scroll-fade-y"
              : "max-h-64 scroll-fade-y overflow-y-hidden"
          }
        >
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
        <CodeBlockFooter className="justify-center">
          <Button
            variant="ghost"
            size="xs"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            <ChevronDownIcon className="transition-transform in-aria-expanded:rotate-180 aria-expanded:rotate-180" />
            {expanded ? "접기" : "더 보기"}
          </Button>
        </CodeBlockFooter>
      </CodeBlock>
    </Example>
  )
}

const middle = `  if (!session) {
    redirect("/login")
  }

  const projects = await db.project.findMany({
    where: { ownerId: session.user.id },
    orderBy: { updatedAt: "desc" },
  })

  return <ProjectList projects={projects} />
}`

const longDiff = [
  { variant: "default", text: "export async function GET(request: Request) {" },
  {
    variant: "removed",
    text: '  const { searchParams } = new URL(request.url, "http://localhost:3000/api/projects?include=owner,members")',
  },
  {
    variant: "added",
    text: '  const { searchParams } = new URL(request.url, process.env.NEXT_PUBLIC_APP_URL ?? request.headers.get("origin") ?? undefined)',
  },
  {
    variant: "added",
    text: '  const include = searchParams.get("include")?.split(",") ?? []',
  },
  {
    variant: "default",
    text: "  return Response.json(await getProjects({ include }))",
  },
  { variant: "default", text: "}" },
] as const

const samples = [
  {
    language: "json",
    title: "package.json",
    code: `{
  "name": "acme-chat",
  "scripts": { "dev": "next dev --turbopack" },
  "dependencies": { "ai": "^6.0.12", "zod": "^4.1.12" }
}`,
  },
  {
    language: "css",
    title: "app/globals.css",
    code: `@import "tailwindcss";

:root {
  --radius: 0.625rem;
}`,
  },
  {
    language: "python",
    title: "main.py",
    code: `def greet(name: str) -> str:
    return f"안녕하세요, {name}님!"`,
  },
  {
    language: "text",
    title: "notes.txt",
    code: "알 수 없는 언어는 일반 줄로 표시됩니다.",
  },
]

const ansi = `$ pnpm test
\x1b[32m✓\x1b[39m src/format.test.ts \x1b[2m(4 tests)\x1b[22m
\x1b[31m✗\x1b[39m src/stream.test.ts \x1b[2m(3 tests | 1 failed)\x1b[22m

Tests  \x1b[31m1 failed\x1b[39m | \x1b[32m6 passed\x1b[39m (7)`

const answer = `입력을 \`useDebounce\` 훅으로 감싸세요:

\`\`\`tsx
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = React.useState(value)

  React.useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
\`\`\`

그다음 설치하세요:

\`\`\`bash
pnpm dlx shadcn@latest add use-debounce
\`\`\``

const files = [
  { id: "route", title: "app/api/chat/route.ts", language: "ts", code: source },
  { id: "chat", title: "components/chat.tsx", language: "tsx", code: chat },
  {
    id: "env",
    title: ".env.local",
    language: "bash",
    code: "AI_GATEWAY_API_KEY=your-api-key",
  },
]

function Highlighted({
  code,
  language,
  ...props
}: React.ComponentProps<typeof CodeBlockContent> & {
  code: string
  language: string
}) {
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlockContent {...props}>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

function CodeBlockWrapLineNumbers() {
  return (
    <Example title="줄바꿈과 줄 번호">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>components/chat.tsx</CodeBlockTitle>
        </CodeBlockHeader>
        <Highlighted code={chat} language="tsx" wrap lineNumbers />
      </CodeBlock>
    </Example>
  )
}

function CodeBlockStartLine() {
  return (
    <Example title="시작 줄">
      <div className="flex w-full flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">기본</p>
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>app/dashboard/page.tsx</CodeBlockTitle>
            </CodeBlockHeader>
            <Highlighted code={middle} language="tsx" lineNumbers startLine={995} />
          </CodeBlock>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-sm font-medium text-muted-foreground">작게</p>
          <CodeBlock size="sm">
            <CodeBlockHeader>
              <CodeBlockTitle>app/dashboard/page.tsx</CodeBlockTitle>
            </CodeBlockHeader>
            <Highlighted code={middle} language="tsx" lineNumbers startLine={995} />
          </CodeBlock>
        </div>
      </div>
    </Example>
  )
}

function CodeBlockDiffWrap() {
  const lines = useHighlightedCode(
    longDiff.map((line) => line.text).join("\n"),
    "ts"
  )

  return (
    <Example title="차이, 줄바꿈, 강조">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>app/api/projects/route.ts</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap lineNumbers startLine={12}>
          {lines.map((line, index) => (
            <CodeBlockLine key={index} variant={longDiff[index]?.variant}>
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

function CodeBlockHeaderEdges() {
  return (
    <Example title="머리글 가장자리">
      <div className="flex flex-col gap-4">
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>제목만</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent>
            {'console.log("title, no actions")'}
          </CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockActions>
            <CodeBlockCopyButton value={install} />
          </CodeBlockActions>
          <CodeBlockContent>{install}</CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <FileCodeIcon
              />
              apps/web/app/(dashboard)/settings/organizations/[organizationId]/members/invitations/page.tsx
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={source} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>
            {"export default function Page() {}"}
          </CodeBlockContent>
        </CodeBlock>
      </div>
    </Example>
  )
}

function CodeBlockSmallest() {
  return (
    <Example title="한 줄과 빈 상태">
      <div className="flex flex-col gap-4">
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>설치</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value="pnpm dlx shadcn@latest add code-block" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <Highlighted
            code="pnpm dlx shadcn@latest add code-block"
            language="bash"
          />
        </CodeBlock>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>output.log</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent>{""}</CodeBlockContent>
        </CodeBlock>
        <CodeBlock>
          <Highlighted code="pnpm dev" language="bash" />
        </CodeBlock>
      </div>
    </Example>
  )
}

const streamed: {
  title?: string
  language: string
  code: string
  lineNumbers?: boolean
  highlight?: number[]
  diff?: boolean
}[] = [
  {
    title: "app/api/chat/route.ts",
    language: "ts",
    lineNumbers: true,
    highlight: [5, 6, 7, 8],
    code: source,
  },
  { language: "bash", code: "pnpm dlx shadcn@latest add code-block" },
  {
    title: "components/search.tsx",
    language: "tsx",
    lineNumbers: true,
    diff: true,
    code: ` export function Search() {
   const [query, setQuery] = React.useState("")
-  const results = useSearch(query)
+  const debounced = useDebounce(query, 300)
+  const results = useSearch(debounced)
 
   return <SearchResults results={results} />
 }`,
  },
]

const offsets = streamed.map((_, index) =>
  streamed
    .slice(0, index)
    .reduce((total, block) => total + block.code.length, 0)
)
const streamedLength = streamed.reduce(
  (sum, block) => sum + block.code.length,
  0
)

function StreamedBlock({
  block,
  code,
}: {
  block: (typeof streamed)[number]
  code: string
}) {
  const rows = code.split("\n")
  const text = block.diff ? rows.map((row) => row.slice(1)).join("\n") : code
  const lines = useHighlightedCode(text, block.language)

  return (
    <CodeBlock>
      {block.title && (
        <CodeBlockHeader>
          <CodeBlockTitle>{block.title}</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton
              value={text}
              disabled={code.length < block.code.length}
            />
          </CodeBlockActions>
        </CodeBlockHeader>
      )}
      <CodeBlockContent lineNumbers={block.lineNumbers}>
        {lines.map((line, index) => (
          <CodeBlockLine
            key={index}
            variant={
              block.diff
                ? rows[index]?.startsWith("+")
                  ? "added"
                  : rows[index]?.startsWith("-")
                    ? "removed"
                    : "default"
                : block.highlight?.includes(index)
                  ? "highlighted"
                  : "default"
            }
          >
            {line}
          </CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

function useStream(length: number) {
  const [position, setPosition] = React.useState(length)

  React.useEffect(() => {
    if (position >= length) {
      return
    }

    const timeout = setTimeout(() => setPosition(position + 3), 16)
    return () => clearTimeout(timeout)
  }, [position, length])

  return [position, () => setPosition(0)] as const
}

function CodeBlockStreamed() {
  const [position, replay] = useStream(streamedLength)

  return (
    <Example title="스트리밍">
      <div className="flex flex-col gap-4">
        {streamed.map(
          (block, index) =>
            position > offsets[index] && (
              <StreamedBlock
                key={block.code}
                block={block}
                code={block.code.slice(0, position - offsets[index])}
              />
            )
        )}
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          disabled={position < streamedLength}
          onClick={replay}
        >
          다시 재생
        </Button>
      </div>
    </Example>
  )
}

function MarkdownCode({
  node,
  className,
  children,
  ...props
}: React.ComponentProps<"code"> & ExtraProps) {
  const incomplete = useIsCodeFenceIncomplete()
  const block = "data-block" in props
  const code = typeof children === "string" ? children : ""
  const language = /language-(\S+)/.exec(className ?? "")?.[1] ?? ""
  const lines = useHighlightedCode(block ? code : "", language)

  if (!block) {
    return (
      <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]">
        {children}
      </code>
    )
  }

  return (
    <CodeBlock className="my-3">
      <CodeBlockHeader>
        <CodeBlockTitle>{language || "text"}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} disabled={incomplete} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

const markdownComponents = { code: MarkdownCode }

function CodeBlockMarkdown() {
  const [position, replay] = useStream(answer.length)

  return (
    <Example title="마크다운">
      <div className="flex flex-col gap-4 text-sm">
        <Streamdown
          components={markdownComponents}
          controls={false}
          isAnimating={position < answer.length}
        >
          {answer.slice(0, position)}
        </Streamdown>
        <Button
          variant="outline"
          size="sm"
          className="self-start"
          disabled={position < answer.length}
          onClick={replay}
        >
          다시 재생
        </Button>
      </div>
    </Example>
  )
}

function CodeBlockLanguages() {
  const lines = useHighlightedCode(ansi, "ansi")

  return (
    <Example title="언어">
      <div className="flex flex-col gap-4">
        {samples.map((sample) => (
          <CodeBlock key={sample.language}>
            <CodeBlockHeader>
              <CodeBlockTitle>{sample.title}</CodeBlockTitle>
            </CodeBlockHeader>
            <Highlighted code={sample.code} language={sample.language} />
          </CodeBlock>
        ))}
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>ANSI</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent wrap>
            {lines.map((line, index) => (
              <CodeBlockLine key={index}>{line}</CodeBlockLine>
            ))}
          </CodeBlockContent>
        </CodeBlock>
      </div>
    </Example>
  )
}

function CodeBlockInCard() {
  return (
    <Example title="카드와 대화상자">
      <div className="flex flex-col items-start gap-4">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>AI SDK 설치</CardTitle>
            <CardDescription>프로젝트에 패키지를 추가하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>터미널</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value="pnpm add ai @ai-sdk/react zod" />
                </CodeBlockActions>
              </CodeBlockHeader>
              <Highlighted
                code="pnpm add ai @ai-sdk/react zod"
                language="bash"
              />
            </CodeBlock>
          </CardContent>
        </Card>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            경로 보기
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>app/api/chat/route.ts</DialogTitle>
              <DialogDescription>
                답을 스트림으로 보내는 경로입니다.
              </DialogDescription>
            </DialogHeader>
            <CodeBlock>
              <Highlighted code={source} language="ts" lineNumbers />
            </CodeBlock>
          </DialogContent>
        </Dialog>
      </div>
    </Example>
  )
}

function CodeBlockInMessage() {
  return (
    <Example title="채팅 답변">
      <div className="flex flex-col gap-4 text-sm">
        <Message align="end">
          <MessageContent>
            <Bubble>
              <BubbleContent>응답은 어떻게 스트림으로 보내나요?</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <Message>
          <MessageContent className="gap-3">
            <p>스트림을 반환하는 라우트 핸들러를 만드세요:</p>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>app/api/chat/route.ts</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={source} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <Highlighted code={source} language="ts" />
            </CodeBlock>
            <p>클라이언트는 useChat으로 읽습니다.</p>
          </MessageContent>
        </Message>
      </div>
    </Example>
  )
}

function CodeBlockTabs() {
  return (
    <Example title="탭">
      <Tabs defaultValue="route">
        <TabsList>
          {files.map((file) => (
            <TabsTrigger key={file.id} value={file.id}>
              {file.title.split("/").at(-1)}
            </TabsTrigger>
          ))}
        </TabsList>
        {files.map((file) => (
          <TabsContent key={file.id} value={file.id}>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>{file.title}</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={file.code} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <Highlighted
                code={file.code}
                language={file.language}
                lineNumbers
              />
            </CodeBlock>
          </TabsContent>
        ))}
      </Tabs>
    </Example>
  )
}

function CodeBlockRtl() {
  return (
    <Example title="오른쪽에서 왼쪽">
      <div dir="rtl" className="flex flex-col gap-3 text-sm">
        <p>أنشئ ملف المسار وأعد البث إلى العميل.</p>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>app/api/chat/route.ts</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={source} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <Highlighted code={source} language="ts" lineNumbers />
        </CodeBlock>
      </div>
    </Example>
  )
}
