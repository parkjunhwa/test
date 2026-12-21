import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field } from "@/components/ui/field"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { MoreHorizontalIcon } from "lucide-react"

export default function SidebarFloatingExample() {
  const data = {
    navMain: [
      {
        title: "시작하기",
        url: "#",
        items: [
          {
            title: "설치",
            url: "#",
          },
          {
            title: "프로젝트 구조",
            url: "#",
          },
        ],
      },
      {
        title: "애플리케이션 만들기",
        url: "#",
        items: [
          {
            title: "라우팅",
            url: "#",
          },
          {
            title: "데이터 가져오기",
            url: "#",
            isActive: true,
          },
          {
            title: "렌더링",
            url: "#",
          },
          {
            title: "캐시",
            url: "#",
          },
          {
            title: "스타일",
            url: "#",
          },
          {
            title: "최적화 중",
            url: "#",
          },
          {
            title: "설정 중",
            url: "#",
          },
          {
            title: "테스트",
            url: "#",
          },
          {
            title: "인증",
            url: "#",
          },
          {
            title: "배포 중",
            url: "#",
          },
          {
            title: "업그레이드 중",
            url: "#",
          },
          {
            title: "예제",
            url: "#",
          },
        ],
      },
      {
        title: "API 참조",
        url: "#",
        items: [
          {
            title: "컴포넌트",
            url: "#",
          },
          {
            title: "파일 규칙",
            url: "#",
          },
          {
            title: "함수",
            url: "#",
          },
          {
            title: "next.config.js Options",
            url: "#",
          },
          {
            title: "CLI",
            url: "#",
          },
          {
            title: "엣지 런타임",
            url: "#",
          },
        ],
      },
      {
        title: "구조",
        url: "#",
        items: [
          {
            title: "접근성",
            url: "#",
          },
          {
            title: "빠른 새로고침",
            url: "#",
          },
          {
            title: "Next.js 컴파일러",
            url: "#",
          },
          {
            title: "지원 브라우저",
            url: "#",
          },
          {
            title: "Turbopack",
            url: "#",
          },
        ],
      },
    ],
  }

  return (
    <SidebarProvider className="bg-background">
      <Sidebar variant="floating">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" render={<a href="#" />}>
                <Item className="p-0" size="xs">
                  <ItemContent>
                    <ItemTitle className="text-sm">문서</ItemTitle>
                    <ItemDescription>v1.0.0</ItemDescription>
                  </ItemContent>
                </Item>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <DropdownMenu key={item.title}>
                  <SidebarMenuItem>
                    <DropdownMenuTrigger
                      render={
                        <SidebarMenuButton className="data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground" />
                      }
                    >
                      {item.title}{" "}
                      <MoreHorizontalIcon className="ml-auto" />
                    </DropdownMenuTrigger>
                    {item.items?.length ? (
                      <DropdownMenuContent side="right" align="start">
                        <DropdownMenuGroup>
                          {item.items.map((subItem) => (
                            <DropdownMenuItem
                              render={<a href={subItem.url} />}
                              key={subItem.title}
                            >
                              {subItem.title}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    ) : null}
                  </SidebarMenuItem>
                </DropdownMenu>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarGroup>
            <Card size="sm" className="-mx-2">
              <CardHeader>
                <CardTitle className="text-sm">
                  뉴스레터 구독
                </CardTitle>
                <CardDescription>
                  사이드바 소식과 업데이트를 받도록 선택하세요.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <Field>
                    <SidebarInput type="email" placeholder="이메일" />
                    <Button
                      className="w-full bg-sidebar-primary text-sidebar-primary-foreground"
                      size="sm"
                    >
                      구독
                    </Button>
                  </Field>
                </form>
              </CardContent>
            </Card>
          </SidebarGroup>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
