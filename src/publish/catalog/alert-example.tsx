import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CircleAlertIcon } from "lucide-react"

export default function AlertExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1">
      <AlertExample1 />
      <AlertExample2 />
      <AlertExample3 />
      <AlertExample4 />
    </ExampleWrapper>
  )
}

function AlertExample1() {
  return (
    <Example title="기본">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <AlertTitle>저장되었습니다. 변경 내용이 반영되었습니다.</AlertTitle>
        </Alert>
        <Alert>
          <AlertTitle>저장되었습니다. 변경 내용이 반영되었습니다.</AlertTitle>
          <AlertDescription>
            제목과 설명이 있는 알림입니다.
          </AlertDescription>
        </Alert>
        <Alert>
          <AlertDescription>
            설명만 있습니다. 제목도 아이콘도 없습니다.
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample2() {
  return (
    <Example title="아이콘 포함">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>
            아이콘과 제목, 그리고 <a href="#">링크</a>.
          </AlertTitle>
        </Alert>
        <Alert>
          <CircleAlertIcon
          />
          <AlertDescription>
            아이콘과 설명만 있습니다. 제목은 없습니다.{" "}
            <a href="#">하지만 링크가 있습니다</a> 그리고 <a href="#">두 번째 링크</a>.
          </AlertDescription>
        </Alert>

        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>저장되었습니다. 변경 내용이 반영되었습니다</AlertTitle>
          <AlertDescription>
            아이콘, 제목, 설명이 있는 알림입니다.
          </AlertDescription>
        </Alert>
        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>
            긴 알림 제목입니다. 내용이 길면 여러 줄로 넘어가는지 보여 줍니다
          </AlertTitle>
        </Alert>
        <Alert>
          <CircleAlertIcon
          />
          <AlertDescription>
            긴 알림 설명입니다. 내용이 길면 여러 줄로 넘어가는지 보여 줍니다
          </AlertDescription>
        </Alert>
        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>
            아주 긴 알림 제목입니다. 여러 줄로 넘어가도 읽기 쉽고 줄바꿈이 자연스러운지 보여 줍니다
          </AlertTitle>
          <AlertDescription>
            알림에 대한 자세한 설명이 똑같이 깁니다. 화면 크기와 너비가 달라도 간격, 정렬, 가독성을 유지한 채 긴 내용을 담을 수 있는지 보여 줍니다. 내용 길이와 관계없이 경험이 일정하게 유지됩니다.
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample3() {
  return (
    <Example title="삭제">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert variant="destructive">
          <CircleAlertIcon
          />
          <AlertTitle>문제가 발생했습니다!</AlertTitle>
          <AlertDescription>
            세션이 만료되었습니다. 다시 로그인해 주세요.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <CircleAlertIcon
          />
          <AlertTitle>결제를 처리하지 못했습니다.</AlertTitle>
          <AlertDescription>
            <p>
              다음을 확인하세요: <a href="#">결제 정보</a> 그리고 다시 시도하세요.
            </p>
            <ul className="list-inside list-disc">
              <li>카드 정보를 확인하세요</li>
              <li>잔액이 충분한지 확인하세요</li>
              <li>청구 주소를 확인하세요</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    </Example>
  )
}

function AlertExample4() {
  return (
    <Example title="작업 포함">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-4">
        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>선택한 이메일을 스팸으로 표시했습니다.</AlertTitle>
          <AlertAction>
            <Button size="xs">실행 취소</Button>
          </AlertAction>
        </Alert>
        <Alert>
          <CircleAlertIcon
          />
          <AlertTitle>선택한 이메일을 스팸으로 표시했습니다.</AlertTitle>
          <AlertDescription>
            긴 알림 제목입니다. 컴포넌트가 긴 내용을 어떻게 다루는지 보여 줍니다.
          </AlertDescription>
          <AlertAction>
            <Badge variant="secondary">배지</Badge>
          </AlertAction>
        </Alert>
      </div>
    </Example>
  )
}
