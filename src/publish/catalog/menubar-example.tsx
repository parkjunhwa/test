"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { FileIcon, FolderIcon, SaveIcon, CircleDashedIcon, BoldIcon, ItalicIcon, UnderlineIcon, ImageIcon, LinkIcon, TableIcon, SearchIcon, CheckIcon, TrashIcon, UserIcon, SettingsIcon, LogOutIcon, CopyIcon, ScissorsIcon, ClipboardPasteIcon } from "lucide-react"

export default function MenubarExample() {
  return (
    <ExampleWrapper>
      <MenubarBasic />
      <MenubarWithSubmenu />
      <MenubarSides />
      <MenubarWithCheckboxes />
      <MenubarWithRadio />
      <MenubarWithIcons />
      <MenubarWithShortcuts />
      <MenubarFormat />
      <MenubarInsert />
      <MenubarDestructive />
      <MenubarInDialog />
      <MenubarWithInset />
    </ExampleWrapper>
  )
}

function MenubarBasic() {
  return (
    <Example title="기본">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>파일</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              새 탭 <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              새 창 <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled>새 시크릿 창</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              인쇄... <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>편집</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              실행 취소 <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              다시 실행 <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>잘라내기</MenubarItem>
            <MenubarItem>복사</MenubarItem>
            <MenubarItem>붙여넣기</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarSides() {
  return (
    <Example title="방향" containerClassName="col-span-2">
      <div className="flex flex-wrap justify-center gap-2">
        {(
          [
            "inline-start",
            "left",
            "top",
            "bottom",
            "right",
            "inline-end",
          ] as const
        ).map((side) => (
          <Menubar key={side}>
            <MenubarMenu>
              <MenubarTrigger className="capitalize">
                {side.replace("-", " ")}
              </MenubarTrigger>
              <MenubarContent side={side}>
                <MenubarGroup>
                  <MenubarItem>새 탭</MenubarItem>
                  <MenubarItem>새 창</MenubarItem>
                  <MenubarItem>새 시크릿 창</MenubarItem>
                </MenubarGroup>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        ))}
      </div>
    </Example>
  )
}

function MenubarWithSubmenu() {
  return (
    <Example title="하위 메뉴 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>파일</MenubarTrigger>
          <MenubarContent>
            <MenubarSub>
              <MenubarSubTrigger>공유</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>이메일 링크</MenubarItem>
                <MenubarItem>메시지</MenubarItem>
                <MenubarItem>메모</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem>
              인쇄... <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>편집</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              실행 취소 <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              다시 실행 <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>찾기</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>찾기...</MenubarItem>
                <MenubarItem>다음 찾기</MenubarItem>
                <MenubarItem>이전 찾기</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem>잘라내기</MenubarItem>
            <MenubarItem>복사</MenubarItem>
            <MenubarItem>붙여넣기</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarWithCheckboxes() {
  return (
    <Example title="체크박스 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>보기</MenubarTrigger>
          <MenubarContent className="w-64">
            <MenubarCheckboxItem>북마크 바 항상 표시</MenubarCheckboxItem>
            <MenubarCheckboxItem checked>
              전체 URL 항상 표시
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem inset>
              새로고침 <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
            <MenubarItem disabled inset>
              강제 새로고침 <MenubarShortcut>⇧⌘R</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>서식</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked>취소선</MenubarCheckboxItem>
            <MenubarCheckboxItem>코드</MenubarCheckboxItem>
            <MenubarCheckboxItem>위 첨자</MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarWithRadio() {
  const [user, setUser] = React.useState("benoit")
  const [theme, setTheme] = React.useState("system")

  return (
    <Example title="라디오 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>프로필</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup value={user} onValueChange={setUser}>
              <MenubarRadioItem value="andy">앤디</MenubarRadioItem>
              <MenubarRadioItem value="benoit">브누아</MenubarRadioItem>
              <MenubarRadioItem value="luis">루이스</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />
            <MenubarItem inset>편집...</MenubarItem>
            <MenubarItem inset>프로필 추가...</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>테마</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup value={theme} onValueChange={setTheme}>
              <MenubarRadioItem value="light">라이트</MenubarRadioItem>
              <MenubarRadioItem value="dark">다크</MenubarRadioItem>
              <MenubarRadioItem value="system">시스템</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarWithIcons() {
  return (
    <Example title="아이콘 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>파일</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <FileIcon
              />
              새 파일 <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <FolderIcon
              />
              폴더 열기
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              <SaveIcon
              />
              저장 <MenubarShortcut>⌘S</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>더보기</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarItem>
                <CircleDashedIcon
                />
                설정
              </MenubarItem>
              <MenubarItem>
                <CircleDashedIcon
                />
                도움말
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem variant="destructive">
                <CircleDashedIcon
                />
                삭제
              </MenubarItem>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarWithShortcuts() {
  return (
    <Example title="단축키 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>파일</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              새 탭 <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              새 창 <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              인쇄... <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>편집</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              실행 취소 <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              다시 실행 <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              잘라내기 <MenubarShortcut>⌘X</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              복사 <MenubarShortcut>⌘C</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              붙여넣기 <MenubarShortcut>⌘V</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarFormat() {
  return (
    <Example title="서식">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>서식</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <BoldIcon
              />
              굵게 <MenubarShortcut>⌘B</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <ItalicIcon
              />
              기울임 <MenubarShortcut>⌘I</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <UnderlineIcon
              />
              밑줄 <MenubarShortcut>⌘U</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarCheckboxItem checked>취소선</MenubarCheckboxItem>
            <MenubarCheckboxItem>코드</MenubarCheckboxItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>보기</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem>눈금자 표시</MenubarCheckboxItem>
            <MenubarCheckboxItem checked>격자 표시</MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem inset>확대</MenubarItem>
            <MenubarItem inset>축소</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarInsert() {
  return (
    <Example title="삽입">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>삽입</MenubarTrigger>
          <MenubarContent>
            <MenubarSub>
              <MenubarSubTrigger>
                <ImageIcon
                />
                미디어
              </MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>이미지</MenubarItem>
                <MenubarItem>영상</MenubarItem>
                <MenubarItem>오디오</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem>
              <LinkIcon
              />
              링크 <MenubarShortcut>⌘K</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <TableIcon
              />
              표
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>도구</MenubarTrigger>
          <MenubarContent className="w-44">
            <MenubarItem>
              <SearchIcon
              />
              찾기 및 바꾸기 <MenubarShortcut>⌘F</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <CheckIcon
              />
              맞춤법 검사
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarDestructive() {
  return (
    <Example title="삭제">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>파일</MenubarTrigger>
          <MenubarContent className="w-40">
            <MenubarItem>
              <FileIcon
              />
              새 파일 <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <FolderIcon
              />
              폴더 열기
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <TrashIcon
              />
              파일 삭제 <MenubarShortcut>⌘⌫</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>계정</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <UserIcon
              />
              프로필
            </MenubarItem>
            <MenubarItem>
              <SettingsIcon
              />
              설정
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <LogOutIcon
              />
              로그아웃
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <TrashIcon
              />
              삭제
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}

function MenubarInDialog() {
  return (
    <Example title="대화상자 안">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>메뉴바 예제</DialogTitle>
            <DialogDescription>
              아래 메뉴바에서 메뉴 항목을 확인하세요.
            </DialogDescription>
          </DialogHeader>
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>파일</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  <CopyIcon
                  />
                  복사
                </MenubarItem>
                <MenubarItem>
                  <ScissorsIcon
                  />
                  잘라내기
                </MenubarItem>
                <MenubarItem>
                  <ClipboardPasteIcon
                  />
                  붙여넣기
                </MenubarItem>
                <MenubarSeparator />
                <MenubarSub>
                  <MenubarSubTrigger>추가 옵션</MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>페이지 저장...</MenubarItem>
                    <MenubarItem>단축키 만들기...</MenubarItem>
                    <MenubarItem>창 이름...</MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>개발자 도구</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem variant="destructive">
                  <TrashIcon
                  />
                  삭제
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>편집</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  실행 취소 <MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  다시 실행 <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

function MenubarWithInset() {
  const [showBookmarks, setShowBookmarks] = React.useState(true)
  const [showUrls, setShowUrls] = React.useState(false)
  const [theme, setTheme] = React.useState("system")

  return (
    <Example title="들여쓰기 포함">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>보기</MenubarTrigger>
          <MenubarContent className="w-44">
            <MenubarGroup>
              <MenubarLabel>작업</MenubarLabel>
              <MenubarItem>
                <CopyIcon
                />
                복사
              </MenubarItem>
              <MenubarItem>
                <ScissorsIcon
                />
                잘라내기
              </MenubarItem>
              <MenubarItem inset>붙여넣기</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel inset>모양</MenubarLabel>
              <MenubarCheckboxItem
                inset
                checked={showBookmarks}
                onCheckedChange={setShowBookmarks}
              >
                북마크
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                inset
                checked={showUrls}
                onCheckedChange={setShowUrls}
              >
                전체 URL
              </MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel inset>테마</MenubarLabel>
              <MenubarRadioGroup value={theme} onValueChange={setTheme}>
                <MenubarRadioItem inset value="light">
                  라이트
                </MenubarRadioItem>
                <MenubarRadioItem inset value="dark">
                  다크
                </MenubarRadioItem>
                <MenubarRadioItem inset value="system">
                  시스템
                </MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger inset>추가 옵션</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>페이지 저장...</MenubarItem>
                  <MenubarItem>단축키 만들기...</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Example>
  )
}
