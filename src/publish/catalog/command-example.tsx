"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { CalendarIcon, SmileIcon, CalculatorIcon, UserIcon, CreditCardIcon, SettingsIcon, HomeIcon, InboxIcon, FileTextIcon, FolderIcon, PlusIcon, FolderPlusIcon, CopyIcon, ScissorsIcon, ClipboardPasteIcon, TrashIcon, LayoutGridIcon, ListIcon, ZoomInIcon, ZoomOutIcon, BellIcon, HelpCircleIcon, ImageIcon, CodeIcon } from "lucide-react"

export default function CommandExample() {
  return (
    <ExampleWrapper>
      <CommandInline />
      <CommandBasic />
      <CommandWithShortcuts />
      <CommandWithGroups />
      <CommandManyItems />
    </ExampleWrapper>
  )
}

function CommandInline() {
  return (
    <Example title="한 줄">
      <Card className="w-full p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput placeholder="명령 또는 검색..." />
            <CommandList>
              <CommandEmpty>결과를 찾지 못했습니다.</CommandEmpty>
              <CommandGroup heading="제안">
                <CommandItem>
                  <CalendarIcon
                  />
                  <span>달력</span>
                </CommandItem>
                <CommandItem>
                  <SmileIcon
                  />
                  <span>이모지 검색</span>
                </CommandItem>
                <CommandItem>
                  <CalculatorIcon
                  />
                  <span>계산기</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="설정">
                <CommandItem>
                  <UserIcon
                  />
                  <span>프로필</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CreditCardIcon
                  />
                  <span>결제</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon
                  />
                  <span>설정</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
    </Example>
  )
}

function CommandBasic() {
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="기본">
      <div className="flex flex-col gap-4">
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="w-fit"
        >
          메뉴 열기
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="명령 또는 검색..." />
            <CommandList>
              <CommandEmpty>결과를 찾지 못했습니다.</CommandEmpty>
              <CommandGroup heading="제안">
                <CommandItem>달력</CommandItem>
                <CommandItem>이모지 검색</CommandItem>
                <CommandItem>계산기</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </div>
    </Example>
  )
}

function CommandWithShortcuts() {
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="단축키 포함">
      <div className="flex flex-col gap-4">
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="w-fit"
        >
          메뉴 열기
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="명령 또는 검색..." />
            <CommandList>
              <CommandEmpty>결과를 찾지 못했습니다.</CommandEmpty>
              <CommandGroup heading="설정">
                <CommandItem>
                  <UserIcon
                  />
                  <span>프로필</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CreditCardIcon
                  />
                  <span>결제</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon
                  />
                  <span>설정</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </div>
    </Example>
  )
}

function CommandWithGroups() {
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="그룹 포함">
      <div className="flex flex-col gap-4">
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="w-fit"
        >
          메뉴 열기
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="명령 또는 검색..." />
            <CommandList>
              <CommandEmpty>결과를 찾지 못했습니다.</CommandEmpty>
              <CommandGroup heading="제안">
                <CommandItem>
                  <CalendarIcon
                  />
                  <span>달력</span>
                </CommandItem>
                <CommandItem>
                  <SmileIcon
                  />
                  <span>이모지 검색</span>
                </CommandItem>
                <CommandItem>
                  <CalculatorIcon
                  />
                  <span>계산기</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="설정">
                <CommandItem>
                  <UserIcon
                  />
                  <span>프로필</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CreditCardIcon
                  />
                  <span>결제</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon
                  />
                  <span>설정</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </div>
    </Example>
  )
}

function CommandManyItems() {
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="많은 그룹과 항목">
      <div className="flex flex-col gap-4">
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="w-fit"
        >
          메뉴 열기
        </Button>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="명령 또는 검색..." />
            <CommandList>
              <CommandEmpty>결과를 찾지 못했습니다.</CommandEmpty>
              <CommandGroup heading="내비게이션">
                <CommandItem>
                  <HomeIcon
                  />
                  <span>홈</span>
                  <CommandShortcut>⌘H</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <InboxIcon
                  />
                  <span>받은편지함</span>
                  <CommandShortcut>⌘I</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <FileTextIcon
                  />
                  <span>문서</span>
                  <CommandShortcut>⌘D</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <FolderIcon
                  />
                  <span>폴더</span>
                  <CommandShortcut>⌘F</CommandShortcut>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="작업">
                <CommandItem>
                  <PlusIcon
                  />
                  <span>새 파일</span>
                  <CommandShortcut>⌘N</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <FolderPlusIcon
                  />
                  <span>새 폴더</span>
                  <CommandShortcut>⇧⌘N</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CopyIcon
                  />
                  <span>복사</span>
                  <CommandShortcut>⌘C</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <ScissorsIcon
                  />
                  <span>잘라내기</span>
                  <CommandShortcut>⌘X</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <ClipboardPasteIcon
                  />
                  <span>붙여넣기</span>
                  <CommandShortcut>⌘V</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <TrashIcon
                  />
                  <span>삭제</span>
                  <CommandShortcut>⌫</CommandShortcut>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="보기">
                <CommandItem>
                  <LayoutGridIcon
                  />
                  <span>격자 보기</span>
                </CommandItem>
                <CommandItem>
                  <ListIcon
                  />
                  <span>목록 보기</span>
                </CommandItem>
                <CommandItem>
                  <ZoomInIcon
                  />
                  <span>확대</span>
                  <CommandShortcut>⌘+</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <ZoomOutIcon
                  />
                  <span>축소</span>
                  <CommandShortcut>⌘-</CommandShortcut>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="계정">
                <CommandItem>
                  <UserIcon
                  />
                  <span>프로필</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CreditCardIcon
                  />
                  <span>결제</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon
                  />
                  <span>설정</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <BellIcon
                  />
                  <span>알림</span>
                </CommandItem>
                <CommandItem>
                  <HelpCircleIcon
                  />
                  <span>도움말과 지원</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="도구">
                <CommandItem>
                  <CalculatorIcon
                  />
                  <span>계산기</span>
                </CommandItem>
                <CommandItem>
                  <CalendarIcon
                  />
                  <span>달력</span>
                </CommandItem>
                <CommandItem>
                  <ImageIcon
                  />
                  <span>이미지 편집기</span>
                </CommandItem>
                <CommandItem>
                  <CodeIcon
                  />
                  <span>코드 편집기</span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </div>
    </Example>
  )
}
