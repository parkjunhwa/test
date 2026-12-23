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
      body: "버튼, 대화상자, 표 같은 부품이 이 저장소의 코드로 들어와 Base UI와 Tailwind 토큰에 연결됩니다. 스타일과 변형이 정리되어 있어 같은 품질로 바로 배치하고, 동작을 바꿔야 할 때는 그 파일만 고치면 됩니다.",
    },
    {
      title: "컴포넌트를 바꿔도 화면이 따라옵니다",
      body: "버튼, 입력, 대화상자, 표는 화면과 분리된 공통 컴포넌트입니다. 부품의 구조나 스타일을 바꾸면 그 부품을 쓰는 화면이 함께 맞춰집니다. 화면마다 마크업을 다시 쓰지 않아도 됩니다.",
    },
    {
      title: "같은 화면을 더 짧게 만듭니다",
      body: "간격, 글자, 상태 표현이 이미 정리되어 있습니다. 카드, 배지, 표를 조합하면 새 화면의 뼈대가 바로 생기고, 반복해서 맞추던 스타일 작업이 줄어듭니다.",
    },
    {
      title: "테마는 토큰만 바꾸면 됩니다",
      body: "주요 색은 디자인 토큰으로 연결되어 있습니다. 라이트, 다크, 자동과 팔레트를 바꿔도 버튼, 차트, 사이드바가 같은 색 체계를 따릅니다.",
    },
    {
      title: "컬러 토큰으로 브랜드 색을 바꿉니다",
      body: "헤더의 컬러 토큰에서 뉴트럴, 블루, 바이올렛, 그린, 오렌지, 로즈와 사용자 색을 고를 수 있습니다. 기본 색, 포커스 링, 차트, 사이드바 강조색이 함께 바뀝니다.",
    },
    {
      title: "모바일과 태블릿에 맞춰 줄어듭니다",
      body: "좁은 화면에서는 사이드바가 접히고, 카드와 표는 가로 폭에 따라 한 줄에서 여러 줄로 다시 배치됩니다. 데스크톱에서 만든 정보 구조가 태블릿과 휴대폰에서도 유지됩니다.",
    },
    {
      title: "한곳을 고치면 모두 반영됩니다",
      body: "색, 간격, 부품이 공통 위치에 있어 수정 범위가 분명합니다. 한 번 고치면 연결된 화면에 같이 반영되고, 이후 기능이 늘어도 같은 방식으로 붙일 수 있습니다.",
    },
    {
      title: "퍼블리싱이 빠르게 끝납니다",
      body: "준비된 컴포넌트와 변형을 바로 배치할 수 있어 시안을 화면으로 옮기는 시간이 짧습니다. 새 메뉴도 기존 카드와 표를 재사용해 같은 품질로 바로 공개할 수 있습니다.",
    },
    {
      title: "Base UI가 키보드와 포커스를 맡습니다",
      body: "대화상자, 메뉴, 선택, 서랍은 Base UI 위에 올라가 있습니다. 열림 상태, 포커스 이동, 키보드 조작이 부품 단위로 맞춰져 화면마다 같은 조작감을 줍니다.",
    },
    {
      title: "TypeScript가 잘못된 조합을 미리 잡습니다",
      body: "컴포넌트 prop과 화면 데이터가 타입으로 연결되어 있습니다. 빠진 값이나 잘못된 변형은 빌드 전에 드러나고, npm run typecheck와 npm run build로 확인할 수 있습니다.",
    },
    {
      title: "Vite가 수정 즉시 화면에 반영합니다",
      body: "개발 서버는 파일을 고치면 바로 다시 그립니다. 퍼블리셔와 개발자가 같은 주소에서 간격, 문구, 상태를 확인하며 화면을 맞출 수 있습니다.",
    },
    {
      title: "컴포넌트 가이드가 살아있는 문서입니다",
      body: "/components에서 버튼, 달력, 표, 사이드바 예시를 한 페이지에서 봅니다. 주소 뒤 앵커로 해당 예시로 바로 이동하고, 화면 너비에 따라 1단에서 6단까지 다시 배열됩니다.",
    },
    {
      title: "파일 주석만 보고 prop을 넣습니다",
      body: "src/components/ui의 각 파일 상단에 한글 주석이 있습니다. 하는 일, 주요 prop, 기본값, 하위 컴포넌트 사용법이 적혀 있어 예시를 본 뒤 바로 화면에 붙일 수 있습니다.",
    },
    {
      title: "변형과 크기가 부품마다 맞춰져 있습니다",
      body: "버튼은 default, outline, secondary, ghost와 여러 크기를 갖고, 배지와 입력도 같은 방식으로 상태를 표현합니다. 화면마다 새 스타일을 만들지 않고 준비된 변형을 고르면 됩니다.",
    },
    {
      title: "링크도 버튼과 같은 모양으로 씁니다",
      body: "render로 버튼을 링크나 다른 요소로 바꿀 수 있습니다. 이동과 실행이 한 화면에서 같은 크기와 포커스 스타일을 유지합니다.",
    },
    {
      title: "사이드바를 네 가지로 바꿔 봅니다",
      body: "/components#sidebar에서 기본, 아이콘, 인셋, 플로팅을 함께 봅니다. 이 앱의 왼쪽 메뉴는 인셋 사이드바라서 접기, 검색, 계정 메뉴까지 실제 배치를 확인할 수 있습니다.",
    },
    {
      title: "메뉴 검색으로 화면을 바로 찾습니다",
      body: "사이드바 검색창에 메뉴 이름을 넣으면 대시보드, 컴포넌트, 문서 메뉴가 바로 줄어듭니다. 항목이 많은 가이드에서도 원하는 화면으로 짧게 이동합니다.",
    },
    {
      title: "데이터 표가 운영 화면의 기본을 갖춥니다",
      body: "대시보드 표는 필터, 정렬, 페이지 이동, 행 순서 변경을 보여 줍니다. TanStack Table과 드래그 조합이라 목록이 길어져도 같은 조작을 유지합니다.",
    },
    {
      title: "차트가 같은 색 토큰을 씁니다",
      body: "대시보드와 차트 예시는 Recharts와 차트 토큰을 씁니다. 팔레트를 바꾸면 막대와 영역 색도 함께 맞춰져 지표 화면의 색이 따로 놀지 않습니다.",
    },
    {
      title: "폼 입력의 이름과 오류가 한 세트로 준비되어있습니다",
      body: "필드, 필드셋, 입력 그룹, 레이블이 준비되어 있습니다. 이름, 설명, 잘못된 값 표시를 같은 간격으로 쌓아 설정과 가입 화면을 빠르게 만듭니다.",
    },
    {
      title: "겹치는 화면을 역할별로 나눕니다",
      body: "대화상자, 알림 대화상자, 시트, 서랍, 팝오버, 호버 카드가 각각 있습니다. 확인이 필요한 작업, 옆에서 여는 패널, 짧은 안내를 같은 규칙으로 배치합니다.",
    },
    {
      title: "빠른 선택은 명령과 콤보박스로 만듭니다",
      body: "명령 팔레트, 콤보박스, 자동완성, 기본 선택이 있습니다. 목록이 길어도 검색과 키보드로 고를 수 있어 필터와 설정 화면이 짧아집니다.",
    },
    {
      title: "날짜와 달력이 한국어 체계를 따릅니다",
      body: "달력은 일요일부터 시작하고, 날짜 선택은 기본, 기간, 드롭다운, 입력을 예시로 보여 줍니다. 시간 선택은 기본 입력과 시계 원판을 보여 줍니다. 보고서 기간과 예약 화면을 같은 부품으로 맞춥니다.",
    },
    {
      title: "아이콘을 목록에서 바로 고릅니다",
      body: "Lucide 아이콘이 /components 아이콘 목록에 모여 있습니다. 메뉴, 버튼, 빈 상태에 같은 아이콘 체계를 쓰면 화면 전체의 기호가 통일됩니다.",
    },
    {
      title: "저장과 완료를 토스트로 바로 알립니다",
      body: "설정 저장, 보고서 준비처럼 짧은 결과는 Sonner 토스트로 보여 줍니다. 화면을 바꾸지 않고도 작업이 끝났다는 피드백을 줄 수 있습니다.",
    },
    {
      title: "코드 예시가 강조와 복사를 지원합니다",
      body: "코드 블록은 Shiki로 구문을 칠하고 복사 버튼을 둡니다. 설치 명령과 사용 코드를 가이드에서 그대로 가져가 구현 시간을 줄입니다.",
    },
    {
      title: "채팅 화면도 같은 부품으로 조립합니다",
      body: "메시지, 말풍선, 메시지 스크롤, 트레이스 예시가 AI SDK의 대화 상태와 연결되어 있습니다. 제품 안내 채팅이나 문서 질의 화면을 기존 카드와 입력으로 붙일 수 있습니다.",
    },
    {
      title: "오른쪽에서 왼쪽 읽기도 예시로 확인합니다",
      body: "방향 컴포넌트와 여러 예시가 RTL 배치를 보여 줍니다. 아랍어처럼 방향이 바뀌는 화면도 같은 부품으로 맞출 수 있습니다.",
    },
    {
      title: "본문 글자 크기가 문서 읽기에 맞춰져 있습니다",
      body: "타이포그래피 예시는 문서와 채팅 프리셋을 나눕니다. 안내 문장, 제목, 코드가 한 화면에서 읽기 쉬운 비율을 유지합니다.",
    },
    {
      title: "전체 화면으로 검토와 발표가 쉽습니다",
      body: "헤더의 전체 화면 버튼으로 사이드바와 본문을 넓게 볼 수 있습니다. 시안 검토나 화면 공유 때 브라우저 틀을 줄이고 내용에 집중합니다.",
    },
    {
      title: "로그인 세션이 화면 접근을 가릅니다",
      body: "로그인하지 않으면 로그인 화면만 열리고, 성공하면 대시보드 틀이 열립니다. 샘플 계정으로 메뉴와 가이드를 바로 둘러볼 수 있습니다.",
    },
    {
      title: "필요한 페이지만 불러와 첫 화면이 가볍습니다",
      body: "대시보드, 메뉴 페이지, 컴포넌트 가이드는 해당 주소에 들어갈 때 불러옵니다. 첫 접속에서 모든 예시를 한꺼번에 받지 않아도 됩니다.",
    },
    {
      title: "퍼블리셔가 작업한 화면을 확인하며 개발자는 옮겨 진행합니다.",
      body: "화면 확인은 실행 중인 사이트와 /components에서 하고, 구현은 src/publish와 src/components/ui를 봅니다. 시안과 코드가 같은 샘플을 기준으로 맞춰집니다.",
    },
    {
      title: "Geist 글꼴로 화면 글자가 통일됩니다",
      body: "본문과 제목이 Geist 가변 글꼴을 씁니다. 대시보드, 메뉴, 컴포넌트 가이드가 같은 글자 체계를 따라 화면을 옮겨도 인상이 유지됩니다.",
    },
    {
      title: "카탈로그 카드의 간격과 테두리가 맞춰져 있습니다",
      body: "예시 카드는 같은 배경, 간격, 테두리를 씁니다. 여러 컴포넌트를 나란히 비교해도 시선이 내용에 머물고, 새 예시를 추가해도 같은 격자에 들어갑니다.",
    },
    {
      title: "다양한 상태표현이 이미 블록형태로 준비되어있습니다.",
      body: "빈 상태, 스켈레톤, 스피너, 진행률, 미터가 있습니다. 데이터가 없거나 불러오는 중인 화면도 임시 문구 대신 같은 부품으로 채울 수 있습니다.",
    },
    {
      title: "표와 목록의 작은 조작이 맞춰져 있습니다",
      body: "페이지네이션, 탭, 아코디언, 스크롤 영역, 크기 조절 패널이 있습니다. 긴 목록과 나뉜 화면을 새로 그리지 않고 기존 조작을 재사용합니다.",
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
            React, TypeScript, Tailwind, shadcn, Base UI를 한 체계로 묶어 두었습니다. 아래에는 퍼블리싱 속도, 테마, 접근성, 데이터 화면, 운영 편의까지 이 저장소에서 바로 확인할 수 있는 장점을 모았습니다.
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
