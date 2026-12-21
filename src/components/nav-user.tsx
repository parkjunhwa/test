"use client"

import * as React from "react"
import { toast } from "sonner"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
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
import { Input } from "@/components/ui/input"
import {
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { signOutAndLeave } from "@/lib/session"
import { EllipsisVerticalIcon, CircleUserRoundIcon, LogOutIcon } from "lucide-react"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useSidebar()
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
    <SidebarMenu>
      <SidebarMenuItem>
        <div className="flex w-full items-center gap-2 rounded-md p-2 pr-8 text-left text-sm group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0">
          <Avatar className="size-8 rounded-lg grayscale">
            <AvatarImage src={user.avatar} alt={name} />
            <AvatarFallback className="rounded-lg">박</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-medium">{name}</span>
            <a
              href={`mailto:${user.email}`}
              className="truncate text-xs text-foreground/70 underline-offset-2 hover:underline"
            >
              {user.email}
            </a>
          </div>
        </div>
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
              <SidebarMenuAction className="top-2.5" />
            }
          >
            <EllipsisVerticalIcon />
            <span className="sr-only">계정 메뉴</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-40"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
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
              <DialogDescription>사이드바에 보이는 이름을 바꿉니다.</DialogDescription>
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
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
