"use client"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { InfoIcon, SaveIcon } from "lucide-react"

export default function TooltipExample() {
  return (
    <ExampleWrapper>
      <TooltipBasic />
      <TooltipSides />
      <TooltipWithIcon />
      <TooltipLongContent />
      <TooltipDisabled />
      <TooltipWithKeyboard />
      <TooltipOnLink />
      <TooltipFormatted />
      <TooltipDelayed />
    </ExampleWrapper>
  )
}

function TooltipBasic() {
  return (
    <Example title="기본">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-fit" />}>
          툴팁 보기
        </TooltipTrigger>
        <TooltipContent>
          <p>라이브러리에 추가</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipSides() {
  return (
    <Example title="방향">
      <div className="flex flex-wrap gap-2">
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
          <Tooltip key={side}>
            <TooltipTrigger
              render={<Button variant="outline" className="w-fit capitalize" />}
            >
              {side.replace("-", " ")}
            </TooltipTrigger>
            <TooltipContent side={side}>
              <p>라이브러리에 추가</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </Example>
  )
}

function TooltipWithIcon() {
  return (
    <Example title="아이콘 포함">
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
          <InfoIcon
          />
          <span className="sr-only">안내</span>
        </TooltipTrigger>
        <TooltipContent>
          <p>추가 정보</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipLongContent() {
  return (
    <Example title="긴 내용">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-fit" />}>
          툴팁 보기
        </TooltipTrigger>
        <TooltipContent>
          작동 방식은 문서에서 더 볼 수 있습니다. 질문이 있으면 문의해 주세요.
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipDisabled() {
  return (
    <Example title="비활성">
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit" />}>
          <Button variant="outline" disabled>
            비활성
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>이 기능은 현재 사용할 수 없습니다</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipWithKeyboard() {
  return (
    <Example title="키보드 단축키 포함">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon-sm" />}>
          <SaveIcon
          />
        </TooltipTrigger>
        <TooltipContent>
          변경 내용 저장 <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipOnLink() {
  return (
    <Example title="링크 위">
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href="#"
              className="w-fit text-sm text-primary underline-offset-4 hover:underline"
              onClick={(e) => e.preventDefault()}
            />
          }
        >
          자세히 보기
        </TooltipTrigger>
        <TooltipContent>
          <p>문서를 보려면 클릭하세요</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipDelayed() {
  return (
    <Example title="지연">
      <Tooltip>
        <TooltipTrigger
          delay={700}
          render={<Button variant="outline" className="w-fit" />}
        >
          잠시 올려 보세요
        </TooltipTrigger>
        <TooltipContent>
          <p>0.7초 뒤에 나타납니다</p>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}

function TooltipFormatted() {
  return (
    <Example title="서식 있는 내용">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" className="w-fit" />}>
          상태
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">활성</p>
            <p className="text-xs opacity-80">2시간 전 업데이트</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </Example>
  )
}
