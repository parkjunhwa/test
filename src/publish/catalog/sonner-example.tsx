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
