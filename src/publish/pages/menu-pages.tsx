import * as React from "react"
import { toast } from "sonner"

import { menuPath } from "@/lib/app-routes"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const pages = [
  { id: "dashboard", title: "대시보드", hint: "매출과 방문자 요약" },
  { id: "lifecycle", title: "라이프사이클", hint: "기획부터 출시까지" },
  { id: "analytics", title: "분석", hint: "채널별 지표" },
  { id: "projects", title: "프로젝트", hint: "진행 중인 작업" },
  { id: "team", title: "팀", hint: "구성원과 역할" },
  { id: "library", title: "데이터 라이브러리", hint: "보관 중인 데이터" },
  { id: "reports", title: "보고서", hint: "기간별 리포트" },
  { id: "assistant", title: "문서 도우미", hint: "shadcn, 기술과 운영 장점" },
  { id: "settings", title: "설정", hint: "알림과 환경설정" },
  { id: "help", title: "도움말", hint: "자주 묻는 질문" },
]

function Page({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className="flex scroll-mt-20 flex-col gap-4 px-4 py-4 md:py-6 lg:px-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

export function MenuPage({ id }: { id: string }) {
  switch (id) {
    case "lifecycle":
      return <LifecyclePage />
    case "analytics":
      return <AnalyticsPage />
    case "projects":
      return <ProjectsPage />
    case "team":
      return <TeamPage />
    case "library":
      return <LibraryPage />
    case "reports":
      return <ReportsPage />
    case "assistant":
      return <AssistantPage />
    case "settings":
      return <SettingsPage />
    case "help":
      return <HelpPage />
    case "search":
      return <SearchPage />
    default:
      return null
  }
}

function LifecyclePage() {
  const steps = [
    { name: "기획", detail: "요구사항과 범위를 정리합니다.", status: "완료" },
    { name: "디자인", detail: "화면과 흐름을 확정합니다.", status: "완료" },
    { name: "개발", detail: "기능을 구현하고 검토합니다.", status: "진행 중" },
    { name: "검증", detail: "품질과 접근성을 확인합니다.", status: "대기" },
    { name: "출시", detail: "운영 환경에 배포합니다.", status: "대기" },
  ]

  return (
    <Page id="lifecycle" title="라이프사이클" description="제품이 기획에서 출시까지 이동하는 단계입니다.">
      <Card>
        <CardContent className="flex flex-col gap-4">
          {steps.map((step, index) => (
            <div key={step.name} className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{step.name}</p>
                  <Badge variant={step.status === "진행 중" ? "default" : "outline"}>{step.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{step.detail}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </Page>
  )
}

function AnalyticsPage() {
  const metrics = [
    { label: "방문자", value: "12,480", note: "지난주 대비 +8.2%" },
    { label: "전환율", value: "3.4%", note: "결제 완료 기준" },
    { label: "이탈률", value: "41%", note: "첫 화면에서 이탈" },
    { label: "평균 체류", value: "4분 12초", note: "세션당 평균" },
  ]
  const channels = [
    { name: "검색", visits: "5,420", share: "43%" },
    { name: "직접 방문", visits: "3,110", share: "25%" },
    { name: "소셜", visits: "2,240", share: "18%" },
    { name: "이메일", visits: "1,710", share: "14%" },
  ]

  return (
    <Page id="analytics" title="분석" description="최근 7일 동안의 유입과 전환입니다.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader>
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-2xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{metric.note}</CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>채널</CardTitle>
          <CardDescription>방문자가 들어온 경로입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>채널</TableHead>
                <TableHead>방문</TableHead>
                <TableHead>비중</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {channels.map((channel) => (
                <TableRow key={channel.name}>
                  <TableCell>{channel.name}</TableCell>
                  <TableCell>{channel.visits}</TableCell>
                  <TableCell>{channel.share}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Page>
  )
}

function ProjectsPage() {
  const projects = [
    { name: "웹사이트 개편", owner: "김서연", due: "2026.12.28", status: "진행 중" },
    { name: "모바일 앱", owner: "박서준", due: "2027.01.15", status: "검토" },
    { name: "결제 개선", owner: "이하은", due: "2026.12.20", status: "완료" },
    { name: "디자인 시스템", owner: "김민준", due: "2027.02.03", status: "시작 전" },
  ]

  return (
    <Page id="projects" title="프로젝트" description="현재 맡은 작업과 마감입니다.">
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>프로젝트</TableHead>
                <TableHead>담당</TableHead>
                <TableHead>마감</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.name}>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>{project.owner}</TableCell>
                  <TableCell>{project.due}</TableCell>
                  <TableCell>
                    <Badge variant={project.status === "완료" ? "secondary" : "outline"}>{project.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Page>
  )
}

function TeamPage() {
  const members = [
    { name: "김서연", role: "디자인", email: "seoyeon@comeprima.co.kr" },
    { name: "박서준", role: "개발", email: "seojun@comeprima.co.kr" },
    { name: "이하은", role: "기획", email: "haeun@comeprima.co.kr" },
    { name: "김민준", role: "운영", email: "minjun@comeprima.co.kr" },
  ]

  return (
    <Page id="team" title="팀" description="함께 일하는 구성원입니다.">
      <div className="grid gap-4 sm:grid-cols-2">
        {members.map((member) => (
          <Card key={member.email}>
            <CardHeader>
              <CardTitle>{member.name}</CardTitle>
              <CardDescription>{member.role}</CardDescription>
            </CardHeader>
            <CardContent>
              <a className="text-sm underline-offset-2 hover:underline" href={`mailto:${member.email}`}>
                {member.email}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </Page>
  )
}

function LibraryPage() {
  const sets = [
    { name: "고객 목록", kind: "표", updated: "오늘", rows: "1,284행" },
    { name: "매출 원장", kind: "표", updated: "어제", rows: "860행" },
    { name: "방문자 로그", kind: "기록", updated: "3일 전", rows: "24,091행" },
  ]

  return (
    <Page id="library" title="데이터 라이브러리" description="분석과 보고서에 쓰는 데이터입니다.">
      <div className="grid gap-4 md:grid-cols-3">
        {sets.map((set) => (
          <Card key={set.name}>
            <CardHeader>
              <CardTitle>{set.name}</CardTitle>
              <CardDescription>{set.kind}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{set.updated}</span>
              <Badge variant="outline">{set.rows}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </Page>
  )
}

function ReportsPage() {
  const reports = [
    { name: "4분기 매출", period: "2026.10.01–2026.12.31" },
    { name: "주간 방문자", period: "2026.12.08–2026.12.14" },
    { name: "팀 활동", period: "12월" },
  ]

  return (
    <Page id="reports" title="보고서" description="기간별로 정리한 리포트입니다.">
      <Card>
        <CardContent className="flex flex-col gap-3">
          {reports.map((report) => (
            <div key={report.name} className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium">{report.name}</p>
                <p className="text-sm text-muted-foreground">{report.period}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast(`${report.name} 보고서를 준비했습니다`)}
              >
                보기
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </Page>
  )
}

function AssistantPage() {
  const points = [
    {
      title: "shadcn으로 부품을 프로젝트 안에 둡니다",
      body: "shadcn은 화면을 외부 라이브러리에 가두지 않습니다. 버튼, 대화상자, 표 같은 부품이 이 저장소의 코드로 들어와 Base UI와 Tailwind 토큰에 연결됩니다. 스타일과 변형이 정리되어 있어 같은 품질로 바로 배치하고, 동작을 바꿔야 할 때는 그 파일만 고치면 됩니다.",
    },
    {
      title: "컴포넌트를 바꿔도 화면이 따라옵니다",
      body: "버튼, 입력, 대화상자, 표는 화면과 분리된 공통 컴포넌트입니다. 부품의 구조나 스타일을 바꾸면 그 부품을 쓰는 화면이 함께 맞춰집니다. 화면마다 마크업을 다시 쓰지 않아도 기술과 컴포넌트를 교체할 수 있습니다.",
    },
    {
      title: "같은 화면을 더 짧게 만듭니다",
      body: "간격, 글자, 상태 표현이 이미 정리되어 있습니다. 카드, 배지, 표를 조합하면 새 화면의 뼈대가 바로 생기고, 반복해서 맞추던 스타일 작업이 줄어듭니다.",
    },
    {
      title: "테마는 토큰만 바꾸면 됩니다",
      body: "주요 색은 디자인 토큰으로 연결되어 있습니다. 라이트, 다크, 자동과 팔레트를 바꿔도 버튼, 차트, 사이드바가 같은 색 체계를 따릅니다. 화면을 하나씩 다시 칠하지 않습니다.",
    },
    {
      title: "모바일과 태블릿에 맞춰 줄어듭니다",
      body: "좁은 화면에서는 사이드바가 접히고, 카드와 표는 가로 폭에 따라 한 줄에서 여러 줄로 다시 배치됩니다. 데스크톱에서 만든 정보 구조가 태블릿과 휴대폰에서도 유지됩니다.",
    },
    {
      title: "고칠 곳이 한곳으로 모입니다",
      body: "색, 간격, 부품이 공통 위치에 있어 수정 범위가 분명합니다. 한 번 고치면 연결된 화면에 같이 반영되고, 이후 기능이 늘어도 같은 방식으로 붙일 수 있습니다. 유지보수 비용이 화면 수에 비례해 커지지 않습니다.",
    },
    {
      title: "퍼블리싱이 빠르게 끝납니다",
      body: "준비된 컴포넌트와 변형을 바로 배치할 수 있어 시안을 화면으로 옮기는 시간이 짧습니다. 새 메뉴도 기존 카드와 표를 재사용해 같은 품질로 바로 공개할 수 있습니다.",
    },
  ]

  return (
    <Page
      id="assistant"
      title="문서 도우미"
      description="이 프로젝트가 화면을 빠르게 만들고, 바꾼 뒤에도 안정적으로 유지하는 이유입니다."
    >
      <Card>
        <CardHeader>
          <CardTitle>부품을 조립하면 화면이 됩니다</CardTitle>
          <CardDescription>
            React, TypeScript, Tailwind, shadcn, Base UI를 한 체계로 묶어 두었습니다. shadcn 부품을 이 프로젝트 코드로 가져와 배치하므로 퍼블리싱이 빠르고, 테마와 레이아웃 변경도 한곳에서 끝납니다.
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {points.map((point) => (
          <Card key={point.title}>
            <CardHeader>
              <CardTitle>{point.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-muted-foreground">{point.body}</CardContent>
          </Card>
        ))}
      </div>
    </Page>
  )
}

function SettingsPage() {
  return (
    <Page id="settings" title="설정" description="알림과 표시 방식을 바꿉니다.">
      <Card>
        <CardContent className="flex flex-col gap-4">
          <label className="grid gap-1.5 text-sm">
            표시 이름
            <Input defaultValue="박준화" />
          </label>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">이메일 알림</p>
              <p className="text-xs text-muted-foreground">보고서가 준비되면 메일로 받습니다.</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">주간 요약</p>
              <p className="text-xs text-muted-foreground">매주 월요일 오전에 요약을 보냅니다.</p>
            </div>
            <Switch />
          </div>
          <div className="flex justify-end">
            <Button onClick={() => toast("설정을 저장했습니다")}>저장</Button>
          </div>
        </CardContent>
      </Card>
    </Page>
  )
}

function HelpPage() {
  const items = [
    { q: "비밀번호는 어디서 바꾸나요?", a: "왼쪽 아래 점 메뉴의 프로필 수정에서 계정 정보를 바꿀 수 있습니다." },
    { q: "보고서는 어떻게 보나요?", a: "보고서 메뉴에서 기간을 고른 뒤 보기를 누르면 내용이 준비됩니다." },
    { q: "팀원을 초대하려면?", a: "팀 메뉴의 구성원 카드에 있는 메일 주소로 초대 메일을 보낼 수 있습니다." },
  ]

  return (
    <Page id="help" title="도움말" description="자주 묻는 질문입니다.">
      <Card>
        <CardContent>
          <Accordion>
            {items.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </Page>
  )
}

function SearchPage() {
  const [query, setQuery] = React.useState("")
  const normalized = query.trim()
  const results = pages.filter((page) =>
    normalized ? `${page.title} ${page.hint}`.includes(normalized) : true
  )

  return (
    <Page id="search" title="검색" description="메뉴와 설명을 찾습니다.">
      <Card>
        <CardContent className="flex flex-col gap-3">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="메뉴 이름 검색"
            aria-label="메뉴 이름 검색"
          />
          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">해당하는 메뉴가 없습니다</p>
          ) : (
            <div className="flex flex-col">
              {results.map((page) => (
                <a
                  key={page.id}
                  href={menuPath(page.id)}
                  className="flex items-center justify-between gap-3 rounded-md px-2 py-2 text-sm hover:bg-muted"
                >
                  <span className="font-medium">{page.title}</span>
                  <span className="text-muted-foreground">{page.hint}</span>
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Page>
  )
}
