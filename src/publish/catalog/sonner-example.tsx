import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"

export default function SonnerExample() {
  return (
    <ExampleWrapper>
      <SonnerBasic />
      <SonnerWithDescription />
      <SonnerSuccess />
      <SonnerError />
      <SonnerAction />
      <SonnerPromise />
    </ExampleWrapper>
  )
}

function SonnerBasic() {
  return (
    <Example title="기본" className="items-center justify-center">
      <Button
        onClick={() => toast("일정이 생성되었습니다")}
        variant="outline"
        className="w-fit"
      >
        토스트 보기
      </Button>
    </Example>
  )
}

function SonnerWithDescription() {
  return (
    <Example title="설명 포함" className="items-center justify-center">
      <Button
        onClick={() =>
          toast("일정이 생성되었습니다", {
            description: "2026.01.03 18:00",
          })
        }
        variant="outline"
        className="w-fit"
      >
        토스트 보기
      </Button>
    </Example>
  )
}

function SonnerSuccess() {
  return (
    <Example title="성공" className="items-center justify-center">
      <Button
        onClick={() => toast.success("저장이 완료되었습니다")}
        variant="outline"
        className="w-fit"
      >
        성공 토스트
      </Button>
    </Example>
  )
}

function SonnerError() {
  return (
    <Example title="오류" className="items-center justify-center">
      <Button
        onClick={() => toast.error("저장하지 못했습니다")}
        variant="outline"
        className="w-fit"
      >
        오류 토스트
      </Button>
    </Example>
  )
}

function SonnerAction() {
  return (
    <Example title="작업 포함" className="items-center justify-center">
      <Button
        onClick={() =>
          toast("파일이 삭제되었습니다", {
            action: {
              label: "실행 취소",
              onClick: () => toast("삭제를 취소했습니다"),
            },
          })
        }
        variant="outline"
        className="w-fit"
      >
        작업 토스트
      </Button>
    </Example>
  )
}

function SonnerPromise() {
  return (
    <Example title="프로미스" className="items-center justify-center">
      <Button
        onClick={() =>
          toast.promise(
            new Promise((resolve) => window.setTimeout(resolve, 1200)),
            {
              loading: "저장하는 중…",
              success: "저장이 완료되었습니다",
              error: "저장하지 못했습니다",
            }
          )
        }
        variant="outline"
        className="w-fit"
      >
        저장하기
      </Button>
    </Example>
  )
}
