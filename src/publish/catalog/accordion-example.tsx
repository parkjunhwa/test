"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowUpRightIcon } from "lucide-react"

export default function AccordionExample() {
  return (
    <ExampleWrapper className="w-full max-w-4xl lg:grid-cols-1 2xl:max-w-4xl 2xl:grid-cols-1">
      <AccordionBasic />
      <AccordionMultiple />
      <AccordionWithBorders />
      <AccordionInCard />
      <AccordionWithDisabled />
      <AccordionControlled />
      <AccordionRtl />
    </ExampleWrapper>
  )
}

function AccordionBasic() {
  const items = [
    {
      value: "item-1",
      trigger: "접근성을 지원하나요?",
      content: "네. WAI-ARIA 디자인 패턴을 따릅니다.",
    },
    {
      value: "item-2",
      trigger: "스타일이 적용되나요?",
      content:
        "네. 다른 컴포넌트와 어울리는 기본 스타일이 있습니다.",
    },
    {
      value: "item-3",
      trigger: "애니메이션이 있나요?",
      content:
        "네. 기본적으로 애니메이션이 있고, 원하면 끌 수 있습니다.",
    },
  ]

  return (
    <Example title="기본">
      <Accordion className="mx-auto max-w-lg">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionMultiple() {
  const items = [
    {
      value: "item-1",
      trigger:
        "기업용 인증 시스템을 만들 때 무엇을 고려해야 하나요?",
      content:
        "기업용 인증 시스템을 만들 때는 여러 요소를 함께 봐야 합니다. 비밀번호 해시와 안전한 저장, 다중 인증, 세션 관리, OAuth2와 SSO 연동, 정기 보안 점검, 무차별 대입을 막는 요청 제한, 자세한 감사 로그가 필요합니다. 확장성, 성능 영향, 개인정보 보호 규정 준수도 함께 고려해야 합니다.",
    },
    {
      value: "item-2",
      trigger:
        "현대 분산 시스템은 여러 지역의 최종 일관성과 데이터 동기화를 어떻게 처리하나요?",
      content:
        "현대 분산 시스템은 여러 지역의 데이터 일관성을 지키기 위해 다양한 전략을 씁니다. 충돌 없는 복제 자료형, 벡터 시계, 가십 프로토콜 같은 기법이 자주 쓰입니다. 이벤트 소싱, 비동기 갱신용 메시지 큐, 정교한 충돌 해결도 함께 사용합니다. 이런 시스템은 일관성, 가용성, 분할 내성 사이에서 균형을 맞춥니다.",
    },
  ]

  return (
    <Example title="다중">
      <Accordion multiple className="mx-auto max-w-lg">
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionWithBorders() {
  const items = [
    {
      value: "billing",
      trigger: "결제는 어떻게 되나요?",
      content:
        "월간과 연간 구독을 제공합니다. 각 주기가 시작될 때 결제되며 언제든 취소할 수 있습니다. 모든 요금제에 자동 백업, 연중무휴 지원, 무제한 팀원이 포함됩니다. 숨은 비용이나 설치비는 없습니다.",
    },
    {
      value: "security",
      trigger: "내 데이터는 안전한가요?",
      content:
        "네. 종단간 암호화, SOC 2 Type II, 정기 외부 보안 감사를 사용합니다. 모든 데이터는 저장과 전송 중에 암호화됩니다. 기업 고객에게는 2단계 인증과 싱글 사인온도 제공합니다.",
    },
    {
      value: "integration",
      trigger: "어떤 연동을 지원하나요?",
      content: (
        <>
          <p>
            Slack, Zapier, Salesforce, HubSpot 등 500개가 넘는 도구와 연동됩니다. REST API와 웹훅으로 직접 연동을 만들 수도 있습니다.
          </p>
          <p>
            API 문서에는 10개가 넘는 언어의 코드 예시가 있습니다.
          </p>
        </>
      ),
    },
  ]

  return (
    <Example title="테두리 포함">
      <Accordion className="mx-auto max-w-lg style-vega:gap-2 style-nova:gap-2 style-lyra:gap-2">
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            className="style-vega:rounded-lg style-vega:border style-nova:rounded-lg style-nova:border style-lyra:border"
          >
            <AccordionTrigger className="font-medium style-vega:px-4 style-vega:text-sm style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:text-sm style-mira:text-xs style-luma:text-sm">
              {item.trigger}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground style-vega:px-4 style-nova:px-2.5 style-nova:text-sm style-lyra:px-2 style-lyra:text-xs style-maia:px-0 style-mira:px-0 style-luma:px-0">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}

function AccordionInCard() {
  const items = [
    {
      value: "plans",
      trigger: "어떤 구독 요금제가 있나요?",
      content: (
        <>
          <p>
            세 가지 요금제가 있습니다. 스타터(월 9,000원), 프로페셔널(월 29,000원), 엔터프라이즈(월 99,000원)입니다. 요금제가 올라갈수록 저장 용량, API, 우선 지원, 팀 협업이 늘어납니다.
          </p>
          <p>
            <a href="#">연간 결제를 사용할 수 있습니다</a> 20% 할인이 적용됩니다. 모든 요금제는 카드 없이 14일 무료 체험을 포함합니다.
          </p>
          <Button size="sm">
            요금제 보기
            <ArrowUpRightIcon
            />
          </Button>
        </>
      ),
    },
    {
      value: "billing",
      trigger: "결제는 어떻게 되나요?",
      content: (
        <>
          <p>
            각 결제 주기가 시작될 때 자동으로 청구됩니다. 주요 신용카드, 페이팔, 기업 고객의 계좌 이체를 받습니다.
          </p>
          <p>
            결제할 때마다 이메일로 청구서가 옵니다. 계정 설정에서 결제 수단과 청구 정보를 언제든 바꿀 수 있습니다. 결제에 실패하면 자동으로 다시 시도하고 이메일로 알립니다.
          </p>
        </>
      ),
    },
    {
      value: "upgrade",
      trigger: "요금제를 바꾸거나 내릴 수 있나요?",
      content: (
        <>
          <p>
            언제든 요금제를 바꿀 수 있습니다. 올리면 남은 기간만큼 일할 계산되어 청구되고, 바로 새 기능을 사용할 수 있습니다.
          </p>
          <p>
            요금제를 내리면 현재 결제 기간이 끝난 뒤 적용되며, 그때까지 프리미엄 기능을 사용할 수 있습니다. 다운그레이드에는 환불이 없습니다.
          </p>
        </>
      ),
    },
    {
      value: "cancel",
      trigger: "구독은 어떻게 취소하나요?",
      content: (
        <>
          <p>
            계정 설정에서 언제든 구독을 취소할 수 있습니다. 해지 수수료는 없습니다. 현재 결제 기간이 끝날 때까지 이용할 수 있습니다.
          </p>
          <p>
            해지 후에도 다시 켤 수 있도록 데이터는 30일간 보관됩니다. 해지 전후에 데이터를 내보낼 수 있습니다. 떠나시는 이유를 들려주시면 도움이 됩니다.
          </p>
        </>
      ),
    },
    {
      value: "refund",
      trigger: "환불 정책은 어떻게 되나요?",
      content: (
        <>
          <p>
            신규 구독은 30일 환불을 보장합니다. 30일 안에 만족하지 못하면 지원팀에 문의하면 전액 환불됩니다.
          </p>
          <p>
            30일이 지나면 남은 기간에 대한 환불은 없지만, 이후 청구를 막으려면 언제든 취소할 수 있습니다. 기업 고객은 계약서의 별도 환불 조건을 따릅니다.
          </p>
        </>
      ),
    },
  ]

  return (
    <Example title="카드 안">
      <Card className="mx-auto w-full max-w-lg gap-4">
        <CardHeader>
          <CardTitle>구독과 결제</CardTitle>
          <CardDescription>
            계정, 요금제, 결제에 대해 자주 묻는 질문
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion
            multiple
            defaultValue={["plans"]}
            className="style-maia:rounded-md style-mira:rounded-md"
          >
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </Example>
  )
}

function AccordionControlled() {
  const [value, setValue] = React.useState<string[]>(["shipping"])

  return (
    <Example title="제어됨">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          열린 항목: {value[0] ?? "없음"}
        </p>
        <Accordion value={value} onValueChange={setValue}>
          <AccordionItem value="shipping">
            <AccordionTrigger>배송은 얼마나 걸리나요?</AccordionTrigger>
            <AccordionContent>
              일반 배송은 2~3일, 빠른 배송은 다음 날 도착합니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>반품은 어떻게 하나요?</AccordionTrigger>
            <AccordionContent>
              수령 후 14일 안에 주문 내역에서 반품을 요청할 수 있습니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </Example>
  )
}

function AccordionRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Accordion className="mx-auto max-w-lg">
          <AccordionItem value="item-1">
            <AccordionTrigger>هل يدعم إمكانية الوصول؟</AccordionTrigger>
            <AccordionContent>
              نعم. يتبع أنماط WAI-ARIA للتصميم.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>هل يمكن فتح أكثر من عنصر؟</AccordionTrigger>
            <AccordionContent>
              نعم. يمكن تفعيل الوضع المتعدد عند الحاجة.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </DirectionProvider>
    </Example>
  )
}

function AccordionWithDisabled() {
  const items = [
    {
      value: "item-1",
      trigger: "계정 기록을 볼 수 있나요?",
      content:
        "네. 대시보드의 계정 기록에서 거래, 요금제 변경, 지원 문의를 모두 볼 수 있습니다.",
      disabled: false,
    },
    {
      value: "item-2",
      trigger: "프리미엄 기능 안내",
      content:
        "이 영역은 프리미엄 기능 안내입니다. 요금제를 올리면 볼 수 있습니다.",
      disabled: true,
    },
    {
      value: "item-3",
      trigger: "이메일은 어떻게 바꾸나요?",
      content:
        "계정 설정에서 이메일을 바꿀 수 있습니다. 새 주소로 확인 메일이 발송됩니다.",
      disabled: false,
    },
  ]

  return (
    <Example title="비활성 포함">
      <Accordion className="mx-auto max-w-lg overflow-hidden border style-vega:rounded-lg style-nova:rounded-lg style-lyra:rounded-none style-maia:rounded-lg style-mira:rounded-lg style-luma:rounded-xl">
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className="p-1 data-open:bg-muted/50"
          >
            <AccordionTrigger className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2">
              {item.trigger}
            </AccordionTrigger>
            <AccordionContent className="style-vega:px-4 style-nova:px-2.5 style-lyra:px-2">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Example>
  )
}
