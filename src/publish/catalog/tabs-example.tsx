import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { AppWindowIcon, CodeIcon, HomeIcon, SearchIcon, SettingsIcon, MoreHorizontalIcon } from "lucide-react"

export default function TabsExample() {
  return (
    <ExampleWrapper>
      <TabsBasic />
      <TabsLine />
      <TabsVariantsComparison />
      <TabsDisabled />
      <TabsWithIcons />
      <TabsIconOnly />
      <TabsMultiple />
      <TabsWithContent />
      <TabsLineWithContent />
      <TabsLineDisabled />
      <TabsWithDropdown />
      <TabsVertical />
      <TabsWithInputAndButton />
      <TabsRtl />
    </ExampleWrapper>
  )
}

function TabsBasic() {
  return (
    <Example title="기본">
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">홈</TabsTrigger>
          <TabsTrigger value="settings">설정</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsLine() {
  return (
    <Example title="줄">
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="analytics">분석</TabsTrigger>
          <TabsTrigger value="reports">보고서</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsVariantsComparison() {
  return (
    <Example title="변형 정렬">
      <div className="flex gap-4">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="analytics">분석</TabsTrigger>
          </TabsList>
        </Tabs>
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="analytics">분석</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </Example>
  )
}

function TabsDisabled() {
  return (
    <Example title="비활성">
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">홈</TabsTrigger>
          <TabsTrigger value="settings" disabled>
            비활성
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithIcons() {
  return (
    <Example title="아이콘 포함">
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">
            <AppWindowIcon
            />
            미리보기
          </TabsTrigger>
          <TabsTrigger value="code">
            <CodeIcon
            />
            코드
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsIconOnly() {
  return (
    <Example title="아이콘만">
      <Tabs defaultValue="home">
        <TabsList>
          <TabsTrigger value="home">
            <HomeIcon
            />
          </TabsTrigger>
          <TabsTrigger value="search">
            <SearchIcon
            />
          </TabsTrigger>
          <TabsTrigger value="settings">
            <SettingsIcon
            />
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsMultiple() {
  return (
    <Example title="다중">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="analytics">분석</TabsTrigger>
          <TabsTrigger value="reports">보고서</TabsTrigger>
          <TabsTrigger value="settings">설정</TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithContent() {
  return (
    <Example title="내용 포함">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">계정</TabsTrigger>
          <TabsTrigger value="password">비밀번호</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            계정 환경설정과 프로필 정보를 관리하세요.
          </TabsContent>
          <TabsContent value="password">
            계정을 안전하게 지키려면 비밀번호를 바꾸세요.
          </TabsContent>
          <TabsContent value="notifications">
            알림을 받는 방법을 설정하세요.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsLineWithContent() {
  return (
    <Example title="내용이 있는 줄">
      <Tabs defaultValue="account">
        <TabsList variant="line">
          <TabsTrigger value="account">계정</TabsTrigger>
          <TabsTrigger value="password">비밀번호</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            계정 환경설정과 프로필 정보를 관리하세요.
          </TabsContent>
          <TabsContent value="password">
            계정을 안전하게 지키려면 비밀번호를 바꾸세요.
          </TabsContent>
          <TabsContent value="notifications">
            알림을 받는 방법을 설정하세요.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsLineDisabled() {
  return (
    <Example title="줄 비활성">
      <Tabs defaultValue="overview">
        <TabsList variant="line">
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="analytics">분석</TabsTrigger>
          <TabsTrigger value="reports" disabled>
            보고서
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </Example>
  )
}

function TabsWithDropdown() {
  return (
    <Example title="드롭다운 포함">
      <Tabs defaultValue="overview">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="analytics">분석</TabsTrigger>
            <TabsTrigger value="reports">보고서</TabsTrigger>
          </TabsList>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon" className="size-8" />}
            >
              <MoreHorizontalIcon
              />
              <span className="sr-only">추가 옵션</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>설정</DropdownMenuItem>
              <DropdownMenuItem>내보내기</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>보관</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="overview">
            대시보드 지표와 핵심 성과를 확인하세요.
          </TabsContent>
          <TabsContent value="analytics">
            데이터에 대한 자세한 분석과 인사이트입니다.
          </TabsContent>
          <TabsContent value="reports">
            맞춤 보고서를 만들고 보세요.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsVertical() {
  return (
    <Example title="세로">
      <Tabs defaultValue="account" orientation="vertical">
        <TabsList>
          <TabsTrigger value="account">계정</TabsTrigger>
          <TabsTrigger value="password">비밀번호</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
        </TabsList>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="account">
            계정 환경설정과 프로필 정보를 관리하세요.
          </TabsContent>
          <TabsContent value="password">
            계정을 안전하게 지키려면 비밀번호를 바꾸세요. 문자, 숫자, 기호를 섞은 강한 비밀번호를 쓰세요.
          </TabsContent>
          <TabsContent value="notifications">
            알림을 받는 방법을 정하세요. 받을 종류와 받는 방식을 고를 수 있습니다.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsWithInputAndButton() {
  return (
    <Example title="입력과 버튼 포함" containerClassName="col-span-full">
      <Tabs defaultValue="overview" className="mx-auto w-full max-w-lg">
        <div className="flex items-center gap-4">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="analytics">분석</TabsTrigger>
          </TabsList>
          <div className="ml-auto flex items-center gap-2">
            <Input placeholder="검색..." className="w-44" />
            <Button>작업</Button>
          </div>
        </div>
        <div className="border style-vega:rounded-lg style-vega:p-6 style-nova:rounded-lg style-nova:p-4 style-lyra:rounded-none style-lyra:p-4 style-maia:rounded-xl style-maia:p-6 style-mira:rounded-md style-mira:p-4 style-luma:rounded-xl style-luma:p-6 style-rhea:rounded-xl style-rhea:p-6">
          <TabsContent value="overview">
            대시보드 지표와 핵심 성과를 확인하세요.
          </TabsContent>
          <TabsContent value="analytics">
            데이터에 대한 자세한 분석과 인사이트입니다.
          </TabsContent>
          <TabsContent value="reports">
            맞춤 보고서를 만들고 보세요.
          </TabsContent>
        </div>
      </Tabs>
    </Example>
  )
}

function TabsRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Tabs defaultValue="home">
          <TabsList>
            <TabsTrigger value="home">الرئيسية</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>
          <TabsContent value="home">راجع مؤشرات لوحة التحكم.</TabsContent>
          <TabsContent value="settings">غيّر تفضيلات الحساب.</TabsContent>
        </Tabs>
      </DirectionProvider>
    </Example>
  )
}
