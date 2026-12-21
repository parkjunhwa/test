import * as React from "react"

import { toast } from "sonner"

import { useAppPath } from "@/hooks/use-app-path"
import { pageTitle } from "@/lib/app-routes"
import { signOutAndLeave } from "@/lib/session"
import { findColorToken, useColorToken } from "@/components/layout/color-token-provider"
import { useTheme } from "@/components/layout/theme-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { colorTokens } from "@/lib/color-tokens"
import {
  CircleUserRoundIcon,
  LogOutIcon,
  MaximizeIcon,
  MinimizeIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
} from "lucide-react"

const user = {
  name: "박준화",
  email: "admin@comeprima.co.kr",
  avatar: "https://github.com/shadcn.png",
}

export function SiteHeader() {
  const path = useAppPath()

  return (
    <header className="sticky top-0 z-30 flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />
        <h1 className="text-base font-medium">{pageTitle(path)}</h1>
        <div className="ml-auto flex items-center gap-1.5">
          <FullscreenButton />
          <AvatarMenu />
          <ThemeSwitch />
          <ColorTokenMenu />
        </div>
      </div>
    </header>
  )
}

function FullscreenButton() {
  const [active, setActive] = React.useState(false)

  React.useEffect(() => {
    const sync = () => setActive(document.fullscreenElement !== null)
    document.addEventListener("fullscreenchange", sync)
    return () => document.removeEventListener("fullscreenchange", sync)
  }, [])

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-pressed={active}
            aria-label={active ? "전체 화면 종료" : "전체 화면"}
            onClick={() => {
              if (document.fullscreenElement) {
                void document.exitFullscreen()
                return
              }
              void document.documentElement.requestFullscreen()
            }}
          />
        }
      >
        {active ? <MinimizeIcon /> : <MaximizeIcon />}
      </TooltipTrigger>
      <TooltipContent>{active ? "전체 화면 종료" : "전체 화면"}</TooltipContent>
    </Tooltip>
  )
}

function AvatarMenu() {
  const [name, setName] = React.useState(user.name)
  const [draft, setDraft] = React.useState(user.name)
  const [profileOpen, setProfileOpen] = React.useState(false)
  const openAfterMenu = React.useRef(false)

  function openProfile() {
    setDraft(name)
    openAfterMenu.current = true
  }

  function saveProfile() {
    const next = draft.trim()
    if (!next) {
      toast("이름을 입력해 주세요")
      return
    }
    setName(next)
    setProfileOpen(false)
    toast("프로필을 저장했습니다")
  }

  return (
    <>
      <DropdownMenu
        onOpenChange={(open) => {
          if (!open && openAfterMenu.current) {
            openAfterMenu.current = false
            setProfileOpen(true)
          }
        }}
      >
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label="계정 메뉴"
            />
          }
        >
          <Avatar className="size-7">
            <AvatarImage src={user.avatar} alt={name} />
            <AvatarFallback>박</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          <DropdownMenuItem onClick={openProfile}>
            <CircleUserRoundIcon />
            프로필 수정
          </DropdownMenuItem>
          <DropdownMenuItem onClick={signOutAndLeave}>
            <LogOutIcon />
            로그아웃
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>프로필 수정</DialogTitle>
            <DialogDescription>상단에 보이는 이름을 바꿉니다.</DialogDescription>
          </DialogHeader>
          <label className="grid gap-1.5 text-sm">
            이름
            <Input value={draft} onChange={(event) => setDraft(event.target.value)} />
          </label>
          <label className="grid gap-1.5 text-sm">
            이메일
            <Input value={user.email} readOnly />
          </label>
          <DialogFooter>
            <Button variant="outline" onClick={() => setProfileOpen(false)}>
              취소
            </Button>
            <Button onClick={saveProfile}>저장</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={0}
      multiple={false}
      value={[theme]}
      aria-label="테마"
      onValueChange={(value) => {
        const next = value[0]
        if (next === "light" || next === "dark" || next === "system") {
          setTheme(next)
        }
      }}
      className="*:data-[slot=toggle-group-item]:px-2"
    >
      <ToggleGroupItem value="light" aria-label="라이트 테마">
        <SunIcon />
        <span className="sr-only">라이트</span>
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="다크 테마">
        <MoonIcon />
        <span className="sr-only">다크</span>
      </ToggleGroupItem>
      <ToggleGroupItem value="system" aria-label="자동 테마">
        <MonitorIcon />
        <span className="sr-only">자동</span>
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

function ColorTokenMenu() {
  const { tokenId, customColor, setTokenId, setCustomColor } = useColorToken()
  const active = findColorToken(tokenId)

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline" size="sm" aria-label="컬러 토큰" />
        }
      >
        <PaletteIcon />
        <span className="hidden sm:inline">
          {tokenId === "custom" ? "직접 지정" : (active?.label ?? "뉴트럴")}
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <div className="flex flex-col gap-3">
          <div>
            <p className="font-medium">컬러 토큰</p>
            <p className="text-xs text-muted-foreground">
              주요 색(--primary, --ring, 차트, 사이드바)을 바꿉니다.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {colorTokens.map((token) => (
              <button
                key={token.id}
                type="button"
                aria-pressed={tokenId === token.id}
                onClick={() => setTokenId(token.id)}
                className="flex items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs aria-pressed:border-ring aria-pressed:ring-2 aria-pressed:ring-ring/40"
              >
                <span
                  className="size-3.5 shrink-0 rounded-full border"
                  style={{ background: token.swatch }}
                />
                {token.label}
              </button>
            ))}
          </div>
          <label className="flex items-center justify-between gap-3 text-xs">
            <span>직접 지정</span>
            <input
              type="color"
              value={customColor}
              aria-label="주요 색 직접 지정"
              onChange={(event) => setCustomColor(event.target.value)}
              className="size-8 cursor-pointer rounded-md border bg-transparent p-0.5"
            />
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}
