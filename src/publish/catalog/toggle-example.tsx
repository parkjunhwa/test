import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { BoldIcon, ItalicIcon, UnderlineIcon, BookmarkIcon } from "lucide-react"

export default function ToggleExample() {
  return (
    <ExampleWrapper>
      <ToggleBasic />
      <ToggleOutline />
      <ToggleSizes />
      <ToggleWithButtonText />
      <ToggleWithButtonIcon />
      <ToggleWithButtonIconText />
      <ToggleDisabled />
      <ToggleWithIcon />
    </ExampleWrapper>
  )
}

function ToggleBasic() {
  return (
    <Example title="기본">
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label="bold 전환" defaultPressed>
          <BoldIcon
          />
        </Toggle>
        <Toggle aria-label="italic 전환">
          <ItalicIcon
          />
        </Toggle>
        <Toggle aria-label="underline 전환">
          <UnderlineIcon
          />
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleOutline() {
  return (
    <Example title="외곽선">
      <div className="flex flex-wrap items-center gap-2">
        <Toggle variant="outline" aria-label="italic 전환">
          <ItalicIcon
          />
          기울임
        </Toggle>
        <Toggle variant="outline" aria-label="bold 전환">
          <BoldIcon
          />
          굵게
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleSizes() {
  return (
    <Example title="크기">
      <div className="flex flex-wrap items-center gap-2">
        <Toggle variant="outline" aria-label="small 전환" size="sm">
          작게
        </Toggle>
        <Toggle variant="outline" aria-label="default 전환" size="default">
          기본
        </Toggle>
        <Toggle variant="outline" aria-label="large 전환" size="lg">
          크게
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleWithButtonText() {
  return (
    <Example title="버튼 텍스트 포함">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            버튼
          </Button>
          <Toggle variant="outline" aria-label="sm 전환" size="sm">
            전환
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="default" variant="outline">
            버튼
          </Button>
          <Toggle variant="outline" aria-label="default 전환" size="default">
            전환
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="lg" variant="outline">
            버튼
          </Button>
          <Toggle variant="outline" aria-label="lg 전환" size="lg">
            전환
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleWithButtonIcon() {
  return (
    <Example title="버튼 아이콘 포함">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm">
            <BoldIcon
            />
          </Button>
          <Toggle variant="outline" aria-label="sm icon 전환" size="sm">
            <BoldIcon
            />
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ItalicIcon
            />
          </Button>
          <Toggle
            variant="outline"
            aria-label="default icon 전환"
            size="default"
          >
            <ItalicIcon
            />
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-lg">
            <UnderlineIcon
            />
          </Button>
          <Toggle variant="outline" aria-label="lg icon 전환" size="lg">
            <UnderlineIcon
            />
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleWithButtonIconText() {
  return (
    <Example title="버튼 아이콘 + 텍스트 포함">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <BoldIcon data-icon="inline-start" />
            버튼
          </Button>
          <Toggle variant="outline" aria-label="sm icon text 전환" size="sm">
            <BoldIcon
            />
            전환
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="default" variant="outline">
            <ItalicIcon data-icon="inline-start" />
            버튼
          </Button>
          <Toggle
            variant="outline"
            aria-label="default icon text 전환"
            size="default"
          >
            <ItalicIcon
            />
            전환
          </Toggle>
        </div>
        <div className="flex items-center gap-2">
          <Button size="lg" variant="outline">
            <UnderlineIcon data-icon="inline-start" />
            버튼
          </Button>
          <Toggle variant="outline" aria-label="lg icon text 전환" size="lg">
            <UnderlineIcon
            />
            전환
          </Toggle>
        </div>
      </div>
    </Example>
  )
}

function ToggleDisabled() {
  return (
    <Example title="비활성">
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label="disabled 전환" disabled>
          비활성
        </Toggle>
        <Toggle variant="outline" aria-label="disabled outline 전환" disabled>
          비활성
        </Toggle>
      </div>
    </Example>
  )
}

function ToggleWithIcon() {
  return (
    <Example title="아이콘 포함">
      <div className="flex flex-wrap items-center gap-2">
        <Toggle aria-label="bookmark 전환" defaultPressed>
          <BookmarkIcon className="group-data-[state=on]/toggle:fill-accent-foreground" />
        </Toggle>
        <Toggle variant="outline" aria-label="bookmark outline 전환">
          <BookmarkIcon className="group-data-[state=on]/toggle:fill-accent-foreground" />
          북마크
        </Toggle>
      </div>
    </Example>
  )
}
