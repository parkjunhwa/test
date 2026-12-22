"use client"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastExample() {
  return (
    <ExampleWrapper>
      <ToastBasic />
      <ToastWithAction />
      <ToastPromise />
      <ToastSuccess />
      <ToastError />
      <ToastStacked />
    </ExampleWrapper>
  )
}

function ToastBasic() {
  return (
    <Example title="기본" className="items-center justify-center">
      <Button
        variant="outline"
        className="w-fit"
        onClick={() =>
          toast.add({
            title: "일정이 만들어졌습니다",
            description: "2026.12.03 09:00",
          })
        }
      >
        토스트 보기
      </Button>
    </Example>
  )
}

function ToastWithAction() {
  function showToast() {
    const id = toast.add({
      title: "일정이 만들어졌습니다",
      description: "이 작업은 취소할 수 있습니다.",
      actionProps: {
        children: "실행 취소",
        onClick() {
          toast.close(id)
          toast.add({
            description: "일정 만들기를 취소했습니다.",
          })
        },
      },
    })
  }

  return (
    <Example title="작업 포함" className="items-center justify-center">
      <Button variant="outline" className="w-fit" onClick={showToast}>
        토스트 보기
      </Button>
    </Example>
  )
}

function ToastPromise() {
  function showToast() {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: "일정" }), 2000)
      }),
      {
        loading: "일정을 만드는 중…",
        success: (data) => `${data.name}을 만들었습니다.`,
        error: "일정을 만들지 못했습니다.",
      }
    )
  }

  return (
    <Example title="프로미스" className="items-center justify-center">
      <Button variant="outline" className="w-fit" onClick={showToast}>
        일정 만들기
      </Button>
    </Example>
  )
}

function ToastSuccess() {
  return (
    <Example title="성공" className="items-center justify-center">
      <Button
        variant="outline"
        className="w-fit"
        onClick={() =>
          toast.add({
            type: "success",
            title: "저장했습니다",
            description: "변경 내용이 반영되었습니다.",
          })
        }
      >
        성공 토스트
      </Button>
    </Example>
  )
}

function ToastStacked() {
  return (
    <Example title="여러 개" className="items-center justify-center">
      <Button
        variant="outline"
        className="w-fit"
        onClick={() => {
          toast.add({
            title: "초안이 저장되었습니다",
            description: "방금 전",
          })
          toast.add({
            type: "success",
            title: "검토 요청을 보냈습니다",
            description: "담당자에게 알림이 전달됩니다.",
          })
          toast.add({
            title: "댓글이 추가되었습니다",
            description: "디자인 검토 스레드",
          })
        }}
      >
        여러 토스트 보기
      </Button>
    </Example>
  )
}

function ToastError() {
  return (
    <Example title="오류" className="items-center justify-center">
      <Button
        variant="outline"
        className="w-fit"
        onClick={() =>
          toast.add({
            type: "error",
            title: "저장하지 못했습니다",
            description: "잠시 후 다시 시도해 주세요.",
          })
        }
      >
        오류 토스트
      </Button>
    </Example>
  )
}
