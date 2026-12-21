"use client"

import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"
import { FileTextIcon, GitBranchIcon, ClockIcon, ChevronRightIcon, CircleUserIcon, SearchIcon, CheckIcon } from "lucide-react"

export default function MarkerExamples() {
  return (
    <ExampleWrapper>
      <MarkerExample />
      <MarkerBorder />
      <MarkerSeparator />
      <MarkerAccordion />
      <MarkerDrawer />
    </ExampleWrapper>
  )
}

function MarkerExample() {
  return (
    <Example title="마커" className="gap-8">
      <Marker>
        <MarkerContent>기본 마커</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <FileTextIcon
          />
        </MarkerIcon>
        <MarkerContent>아이콘이 있는 마커</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>스피너가 있는 마커</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">
          반짝임 효과가 있는 마커
        </MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerContent className="shimmer">생각 중...</MarkerContent>
      </Marker>
      <Marker render={<a href="#" />}>
        <MarkerIcon>
          <GitBranchIcon
          />
        </MarkerIcon>
        <MarkerContent>링크로 쓰는 마커</MarkerContent>
      </Marker>
      <Marker
        render={
          <button
            onClick={() => toast("버튼을 눌렀습니다")}
            className="transition-colors hover:text-foreground"
          />
        }
      >
        <MarkerIcon>
          <ClockIcon
          />
        </MarkerIcon>
        <MarkerContent className="flex-1">
          <div>버튼으로 쓰는 마커</div>
        </MarkerContent>
        <MarkerIcon>
          <ChevronRightIcon
          />
        </MarkerIcon>
      </Marker>
      <Marker>
        <MarkerIcon>
          <CircleUserIcon
          />
        </MarkerIcon>
        <MarkerContent>리아가 채팅에 들어왔습니다</MarkerContent>
      </Marker>
      <Marker className="justify-center">
        <MarkerContent>
          <strong className="font-medium">이서윤</strong> 님이 채팅을 나갔습니다
        </MarkerContent>
      </Marker>
      <Marker className="flex-col">
        <MarkerIcon>
          <FileTextIcon
          />
        </MarkerIcon>
        <MarkerContent>위에 아이콘이 있는 마커</MarkerContent>
      </Marker>
    </Example>
  )
}

function MarkerBorder() {
  return (
    <Example title="테두리" className="gap-3">
      <Marker variant="border">
        <MarkerIcon>
          <GitBranchIcon
          />
        </MarkerIcon>
        <MarkerContent>릴리스 후보로 전환했습니다</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <SearchIcon
          />
        </MarkerIcon>
        <MarkerContent>관련 파일 8개를 검토했습니다</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <FileTextIcon
          />
        </MarkerIcon>
        <MarkerContent>구현 메모를 열었습니다</MarkerContent>
      </Marker>
    </Example>
  )
}

function MarkerSeparator() {
  return (
    <Example title="구분선" className="gap-8">
      <Marker variant="separator">
        <MarkerContent>42초 작업</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>대화를 압축하는 중</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent className="shimmer">파일 4개 읽는 중</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <CheckIcon
          />
        </MarkerIcon>
        <MarkerContent>대화가 압축되었습니다</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>
          그리고 <a href="#">자세히 보기</a>
        </MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>
          <Button variant="outline">
            <GitBranchIcon
            />
            버튼
          </Button>
        </MarkerContent>
      </Marker>
    </Example>
  )
}

function MarkerAccordion() {
  return (
    <Example title="아코디언" containerClassName="min-h-72">
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>
            <Marker>
              <MarkerIcon>
                <ClockIcon
                />
              </MarkerIcon>
              <MarkerContent>42초 작업</MarkerContent>
            </Marker>
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-sm text-muted-foreground">
              현재 폴더의 파일 목록을 요청했습니다. 도우미가 그 목록으로 답했습니다.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Example>
  )
}

function MarkerDrawer() {
  return (
    <Example title="서랍">
      <Drawer swipeDirection="right">
        <Marker variant="separator">
          <DrawerTrigger render={<Button variant="outline" />}>
            <SearchIcon data-icon="inline-start" />
            파일 4개를 살펴봤습니다
          </DrawerTrigger>
        </Marker>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>파일 활동</DrawerTitle>
            <DrawerDescription>
              답을 준비하면서 읽은 파일입니다.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 px-4 text-sm">
            <div className="flex items-center justify-between gap-4 rounded-md border px-3 py-2">
              <span className="truncate">app/chat/page.tsx</span>
              <span className="text-muted-foreground">read</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-md border px-3 py-2">
              <span className="truncate">components/message.tsx</span>
              <span className="text-muted-foreground">read</span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-md border px-3 py-2">
              <span className="truncate">lib/ai.ts</span>
              <span className="text-muted-foreground">read</span>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>
              닫기
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </Example>
  )
}
