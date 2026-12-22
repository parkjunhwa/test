import * as React from "react"
import { Image } from "@/publish/catalog/next-shims"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { DirectionProvider } from "@/components/ui/direction"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`
)

const works = [
  {
    artist: "오르넬라",
    art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "김민호",
    art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "블라디미르",
    art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
] as const

export default function ScrollAreaExample() {
  return (
    <ExampleWrapper>
      <ScrollAreaVertical />
      <ScrollAreaHorizontal />
      <ScrollAreaBoth />
      <ScrollAreaChat />
      <ScrollAreaRtl />
    </ExampleWrapper>
  )
}

function ScrollAreaVertical() {
  return (
    <Example title="세로">
      <ScrollArea className="mx-auto h-72 w-48 rounded-md border style-luma:rounded-2xl style-rhea:rounded-2xl">
        <div className="p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">태그</h4>
          {tags.map((tag) => (
            <React.Fragment key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </React.Fragment>
          ))}
        </div>
      </ScrollArea>
    </Example>
  )
}

function ScrollAreaHorizontal() {
  return (
    <Example title="가로">
      <ScrollArea className="mx-auto w-full max-w-96 rounded-md border p-4 style-luma:rounded-2xl style-rhea:rounded-2xl">
        <div className="flex gap-4">
          {works.map((artwork) => (
            <figure key={artwork.artist} className="shrink-0">
              <div className="overflow-hidden rounded-md">
                <Image
                  src={artwork.art}
                  alt={`${artwork.artist}의 사진`}
                  className="aspect-[3/4] h-fit w-fit object-cover"
                  width={300}
                  height={400}
                />
              </div>
              <figcaption className="pt-2 text-xs text-muted-foreground">
                사진: 
                <span className="font-semibold text-foreground">
                  {artwork.artist}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Example>
  )
}

function ScrollAreaBoth() {
  return (
    <Example title="양방향">
      <ScrollArea className="mx-auto h-48 w-full max-w-72 rounded-md border">
        <div className="w-[36rem] p-4">
          {Array.from({ length: 12 }).map((_, row) => (
            <div key={row} className="flex gap-4 py-1 text-sm whitespace-nowrap">
              {Array.from({ length: 6 }).map((__, col) => (
                <span key={col}>항목 {row + 1}-{col + 1}</span>
              ))}
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Example>
  )
}

function ScrollAreaChat() {
  return (
    <Example title="대화 목록">
      <ScrollArea className="mx-auto h-56 w-full max-w-72 rounded-md border">
        <div className="flex flex-col gap-2 p-3">
          {Array.from({ length: 16 }).map((_, index) => (
            <div
              key={index}
              className="rounded-lg bg-muted px-3 py-2 text-sm"
            >
              메시지 {index + 1}: 스크롤해서 이전 대화를 확인하세요.
            </div>
          ))}
        </div>
      </ScrollArea>
    </Example>
  )
}

function ScrollAreaRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <ScrollArea className="mx-auto h-56 w-full max-w-72 rounded-md border">
          <div className="p-4">
            <h4 className="mb-4 text-sm leading-none font-medium">الوسوم</h4>
            {tags.slice(0, 20).map((tag) => (
              <React.Fragment key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </React.Fragment>
            ))}
          </div>
        </ScrollArea>
      </DirectionProvider>
    </Example>
  )
}
