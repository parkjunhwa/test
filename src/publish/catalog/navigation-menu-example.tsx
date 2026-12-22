"use client"

import * as React from "react"
import { Link } from "@/publish/catalog/next-shims"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { DirectionProvider } from "@/components/ui/direction"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { CircleAlertIcon } from "lucide-react"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "알림 대화상자",
    href: "/docs/primitives/alert-dialog",
    description:
      "중요한 내용을 알리고 응답을 받는 모달 대화상자입니다.",
  },
  {
    title: "호버 카드",
    href: "/docs/primitives/hover-card",
    description:
      "링크 뒤의 내용을 미리 볼 수 있게 합니다.",
  },
  {
    title: "진행률",
    href: "/docs/primitives/progress",
    description:
      "작업 진행 정도를 주로 막대로 보여 줍니다.",
  },
  {
    title: "스크롤 영역",
    href: "/docs/primitives/scroll-area",
    description: "내용을 시각적으로 구분합니다.",
  },
  {
    title: "탭",
    href: "/docs/primitives/tabs",
    description:
      "한 번에 하나씩 보여주는 겹쳐진 내용 영역, 즉 탭입니다.",
  },
  {
    title: "툴팁",
    href: "/docs/primitives/tooltip",
    description:
      "요소에 포커스가 가거나 마우스를 올리면 관련 정보를 보여주는 팝업입니다.",
  },
]

export default function NavigationMenuExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1">
      <NavigationMenuLinks />
      <NavigationMenuBasic />
      <NavigationMenuRtl />
    </ExampleWrapper>
  )
}

function NavigationMenuLinks() {
  return (
    <Example title="링크만">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link href="#navigation-menu" />}
              className={navigationMenuTriggerStyle()}
            >
              홈
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link href="#components" />}
              className={navigationMenuTriggerStyle()}
            >
              컴포넌트
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link href="#toolbar" />}
              className={navigationMenuTriggerStyle()}
            >
              툴바
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Example>
  )
}

function NavigationMenuRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href="#navigation-menu" />}
                className={navigationMenuTriggerStyle()}
              >
                الرئيسية
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>المكوّنات</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-72 gap-1">
                  <ListItem href="#dialog" title="مربع الحوار">
                    نافذة تظهر فوق المحتوى الحالي.
                  </ListItem>
                  <ListItem href="#tooltip" title="تلميح">
                    معلومات إضافية عند التركيز أو التحويم.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </DirectionProvider>
    </Example>
  )
}

function NavigationMenuBasic() {
  return (
    <Example title="기본">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>시작하기</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-96">
                <ListItem href="/docs" title="소개">
                  Tailwind CSS로 만든 재사용 컴포넌트입니다.
                </ListItem>
                <ListItem href="/docs/installation" title="설치">
                  의존성을 설치하고 앱 구조를 잡는 방법입니다.
                </ListItem>
                <ListItem href="/docs/primitives/typography" title="타이포그래피">
                  제목, 문단, 목록 등의 스타일입니다
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>컴포넌트</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                {components.map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>아이콘 포함</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px]">
                <li>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <CircleAlertIcon
                    />
                    백로그
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <CircleAlertIcon
                    />
                    할 일
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    render={
                      <Link href="#" className="flex-row items-center gap-2" />
                    }
                  >
                    <CircleAlertIcon
                    />
                    완료
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link href="/docs" />}
              className={navigationMenuTriggerStyle()}
            >
              문서
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Example>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<Link href={href} />}>
        <div className="flex flex-col gap-1 style-vega:text-sm style-nova:text-sm style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}
