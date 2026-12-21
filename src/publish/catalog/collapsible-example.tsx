"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronRightIcon, FolderIcon, FileIcon, MinimizeIcon, MaximizeIcon } from "lucide-react"

export default function CollapsibleExample() {
  return (
    <ExampleWrapper>
      <CollapsibleBasic />
      <CollapsibleFaq />
      <CollapsibleDisabled />
      <CollapsibleFileTree />
      <CollapsibleSettings />
    </ExampleWrapper>
  )
}

function CollapsibleBasic() {
  return (
    <Example title="기본">
      <Collapsible className="flex w-full max-w-sm flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium">주문 상세</p>
          <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
            펼치기
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="rounded-lg border p-3 text-sm text-muted-foreground">
          주문번호 20261221-001 · 결제 금액 128,000원 · 배송 준비 중
        </CollapsibleContent>
      </Collapsible>
    </Example>
  )
}

function CollapsibleFaq() {
  return (
    <Example title="자주 묻는 질문">
      <div className="flex w-full max-w-sm flex-col gap-2">
        {[
          ["배송은 얼마나 걸리나요?", "평일 기준 1~2일 안에 출고됩니다."],
          ["영수증을 받을 수 있나요?", "주문 상세에서 PDF로 내려받을 수 있습니다."],
        ].map(([question, answer]) => (
          <Collapsible key={question} className="rounded-lg border px-3 py-2">
            <CollapsibleTrigger
              render={
                <Button variant="ghost" className="h-auto w-full justify-between px-0" />
              }
            >
              {question}
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-2 text-sm text-muted-foreground">
              {answer}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </Example>
  )
}

function CollapsibleDisabled() {
  return (
    <Example title="비활성">
      <Collapsible disabled className="flex w-full max-w-sm flex-col gap-2">
        <CollapsibleTrigger render={<Button variant="outline" disabled />}>
          잠긴 내용
        </CollapsibleTrigger>
        <CollapsibleContent>이 내용은 열 수 없습니다.</CollapsibleContent>
      </Collapsible>
    </Example>
  )
}

type FileTreeItem = { name: string } | { name: string; items: FileTreeItem[] }

function CollapsibleFileTree() {
  const fileTree: FileTreeItem[] = [
    {
      name: "components",
      items: [
        {
          name: "ui",
          items: [
            { name: "button.tsx" },
            { name: "card.tsx" },
            { name: "dialog.tsx" },
            { name: "input.tsx" },
            { name: "select.tsx" },
            { name: "table.tsx" },
          ],
        },
        { name: "login-form.tsx" },
        { name: "register-form.tsx" },
      ],
    },
    {
      name: "lib",
      items: [{ name: "utils.ts" }, { name: "cn.ts" }, { name: "api.ts" }],
    },
    {
      name: "hooks",
      items: [
        { name: "use-media-query.ts" },
        { name: "use-debounce.ts" },
        { name: "use-local-storage.ts" },
      ],
    },
    {
      name: "types",
      items: [{ name: "index.d.ts" }, { name: "api.d.ts" }],
    },
    {
      name: "public",
      items: [
        { name: "favicon.ico" },
        { name: "logo.svg" },
        { name: "images" },
      ],
    },
    { name: "app.tsx" },
    { name: "layout.tsx" },
    { name: "globals.css" },
    { name: "package.json" },
    { name: "tsconfig.json" },
    { name: "README.md" },
    { name: ".gitignore" },
  ]

  const renderItem = (fileItem: FileTreeItem) => {
    if ("items" in fileItem) {
      return (
        <Collapsible key={fileItem.name}>
          <CollapsibleTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                className="group w-full justify-start transition-none hover:bg-accent hover:text-accent-foreground"
              />
            }
          >
            <ChevronRightIcon className="transition-transform group-data-[state=open]:rotate-90" />
            <FolderIcon
            />
            {fileItem.name}
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-1 ml-5 style-lyra:ml-4">
            <div className="flex flex-col gap-1">
              {fileItem.items.map((child) => renderItem(child))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )
    }
    return (
      <Button
        key={fileItem.name}
        variant="link"
        size="sm"
        className="w-full justify-start gap-2 text-foreground"
      >
        <FileIcon
        />
        <span>{fileItem.name}</span>
      </Button>
    )
  }

  return (
    <Example title="파일 트리" className="items-center">
      <Card className="mx-auto w-full max-w-[16rem] gap-2" size="sm">
        <CardHeader>
          <Tabs defaultValue="explorer">
            <TabsList className="w-full">
              <TabsTrigger value="explorer">탐색기</TabsTrigger>
              <TabsTrigger value="settings">외곽선</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1">
            {fileTree.map((item) => renderItem(item))}
          </div>
        </CardContent>
      </Card>
    </Example>
  )
}

function CollapsibleSettings() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Example title="설정" className="items-center">
      <Card className="mx-auto w-full max-w-xs" size="sm">
        <CardHeader>
          <CardTitle>반경</CardTitle>
          <CardDescription>
            요소의 모서리 둥글기를 설정하세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="flex items-start gap-2"
          >
            <FieldGroup className="grid w-full grid-cols-2 gap-2">
              <Field>
                <FieldLabel htmlFor="radius-x" className="sr-only">
                  가로 반경
                </FieldLabel>
                <Input id="radius" placeholder="0" defaultValue={0} />
              </Field>
              <Field>
                <FieldLabel htmlFor="radius-y" className="sr-only">
                  세로 반경
                </FieldLabel>
                <Input id="radius" placeholder="0" defaultValue={0} />
              </Field>
              <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
                <Field>
                  <FieldLabel htmlFor="radius-x" className="sr-only">
                    가로 반경
                  </FieldLabel>
                  <Input id="radius" placeholder="0" defaultValue={0} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="radius-y" className="sr-only">
                    세로 반경
                  </FieldLabel>
                  <Input id="radius" placeholder="0" defaultValue={0} />
                </Field>
              </CollapsibleContent>
            </FieldGroup>
            <CollapsibleTrigger
              render={<Button variant="outline" size="icon" />}
            >
              {isOpen ? (
                <MinimizeIcon
                />
              ) : (
                <MaximizeIcon
                />
              )}
            </CollapsibleTrigger>
          </Collapsible>
        </CardContent>
      </Card>
    </Example>
  )
}
