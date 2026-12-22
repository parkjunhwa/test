import type * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function TypesetExample() {
  return (
    <ExampleWrapper>
      <TypesetScale />
      <TypesetSizePresets />
      <TypesetDocs />
      <TypesetChat />
      <TypesetOptOut />
      <TypesetScroll />
    </ExampleWrapper>
  )
}

const scaleRows = [
  { tag: "h1", label: "제목 1", size: "1.75em", leading: "1.3" },
  { tag: "h2", label: "제목 2", size: "1.25em", leading: "1.4" },
  { tag: "h3", label: "제목 3", size: "1.125em", leading: "1.45" },
  { tag: "h4", label: "제목 4", size: "1em", leading: "1.5" },
  { tag: "h5", label: "제목 5", size: "0.875em", leading: "1.5" },
  { tag: "h6", label: "제목 6", size: "0.8125em", leading: "1.5" },
] as const

function TypesetScale() {
  return (
    <Example title="글자 크기 체계">
      <div className="typeset typeset-docs w-full">
        <p className="not-typeset mb-3 text-xs text-muted-foreground">
          문서 프리셋 기준입니다. 본문 15px, 제목은 본문 대비 비율로 커집니다.
        </p>
        <div className="flex flex-col gap-4">
          {scaleRows.map((row) => {
            const Heading = row.tag
            return (
              <div key={row.tag} className="border-b pb-3 last:border-b-0">
                <p className="not-typeset mb-1 text-xs text-muted-foreground">
                  {row.tag} · {row.size} · 줄 간격 {row.leading}
                </p>
                <Heading>{row.label} 샘플 문장</Heading>
              </div>
            )
          })}
          <div className="border-b pb-3">
            <p className="not-typeset mb-1 text-xs text-muted-foreground">
              본문 · 1em · 줄 간격 1.75
            </p>
            <p>본문 샘플 문장입니다. 문서 읽기에 맞춘 기본 크기입니다.</p>
          </div>
          <div>
            <p className="not-typeset mb-1 text-xs text-muted-foreground">
              코드 · 0.85em
            </p>
            <p>
              본문 안의 코드는 <code>npm run dev</code>처럼 조금 작게 보입니다.
            </p>
          </div>
        </div>
      </div>
    </Example>
  )
}

function TypesetSizePresets() {
  return (
    <Example title="본문 크기 단계">
      <div className="flex w-full flex-col gap-4">
        <SizePreset size="14px" title="작게" />
        <SizePreset size="15px" title="문서" />
        <SizePreset size="18px" title="크게" />
      </div>
    </Example>
  )
}

function SizePreset({ size, title }: { size: string; title: string }) {
  return (
    <div
      className="typeset typeset-docs rounded-lg border p-3"
      style={{ "--typeset-size": size } as React.CSSProperties}
    >
      <p className="not-typeset mb-2 text-xs text-muted-foreground">
        {title} · --typeset-size: {size}
      </p>
      <h2>같은 제목, 다른 본문 크기</h2>
      <p>본문 크기가 바뀌면 제목과 목록도 같은 비율로 따라갑니다.</p>
    </div>
  )
}

function TypesetDocs() {
  return (
    <Example title="문서">
      <article className="typeset typeset-docs max-w-prose">
        <h1>배포 안내</h1>
        <p>
          이 문서는 마크다운을 그대로 보여 주는 화면을 위한 예시입니다. 제목,
          문단, 목록, 코드는 클래스 없이 스타일이 적용됩니다.
        </p>
        <h2>준비</h2>
        <ul>
          <li>
            저장소를 받은 뒤 <code>npm install</code>을 실행합니다.
          </li>
          <li>
            개발 서버는 <code>npm run dev</code>로 켭니다.
          </li>
        </ul>
        <blockquote>
          본문 리듬은 <code>--typeset-size</code>,{" "}
          <code>--typeset-leading</code>, <code>--typeset-flow</code>로
          맞춥니다.
        </blockquote>
        <pre>
          <code>{`npm run build
npm run preview`}</code>
        </pre>
      </article>
    </Example>
  )
}

function TypesetChat() {
  return (
    <Example title="채팅">
      <div className="typeset typeset-chat max-w-sm rounded-xl bg-muted px-3 py-2">
        <p>오늘 배포 일정을 정리해 주세요.</p>
        <ul>
          <li>오전: 스테이징 확인</li>
          <li>오후: 운영 반영</li>
        </ul>
      </div>
    </Example>
  )
}

function TypesetOptOut() {
  return (
    <Example title="컴포넌트 제외">
      <div className="typeset typeset-docs max-w-prose">
        <p>본문 스타일은 유지하고, 안쪽 카드는 원래 모양을 지킵니다.</p>
        <Card className="not-typeset">
          <CardHeader>
            <CardTitle>알림</CardTitle>
            <CardDescription>
              카드 안의 글꼴과 여백은 Typeset이 바꾸지 않습니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="sm">확인</Button>
          </CardContent>
        </Card>
      </div>
    </Example>
  )
}

function TypesetScroll() {
  return (
    <Example title="넓은 표">
      <div className="typeset typeset-docs w-full max-w-md">
        <div className="typeset-scroll">
          <table>
            <thead>
              <tr>
                <th>항목</th>
                <th>담당</th>
                <th>상태</th>
                <th>마감</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>로그인 화면</td>
                <td>박준화</td>
                <td>완료</td>
                <td>2026.12.18</td>
                <td>배경 교체</td>
              </tr>
              <tr>
                <td>컴포넌트 목록</td>
                <td>박준화</td>
                <td>진행 중</td>
                <td>2026.12.22</td>
                <td>빠진 항목 추가</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Example>
  )
}
