"use client"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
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

const PARAGRAPHS = [
  "입력하는 동안 변경 내용이 자동으로 저장됩니다.",
  "배송은 지역과 결제 때 고른 방법에 따라 보통 영업일 기준 3일에서 5일 걸립니다.",
  "이메일로 계정 알림과 주문 소식을 보냅니다. 프로필 설정에서 언제든 바꿀 수 있습니다.",
  "2단계 인증은 계정에 보안을 한 겹 더합니다. 켜면 비밀번호와 함께 인증 앱의 코드를 입력해야 합니다. 결제 수단이나 민감한 정보를 저장한다면 켜 두는 것이 좋습니다.",
  "계속하면 서비스 약관과 개인정보 처리방침에 동의하게 됩니다. 제품 개선, 맞춤 경험, 문제 해결을 위해 사용 데이터를 수집합니다. 계정 설정에서 언제든 데이터를 내보내거나 삭제할 수 있습니다. 외부 서비스는 각자의 정책이 있으니 연결 전에 확인하세요.",
  "반품을 받은 뒤 영업일 기준 5일에서 10일 안에 환불합니다. 사용하지 않은 상품이고 원래 포장이 있어야 합니다. 저희 실수나 불량이 아니면 배송비는 환불되지 않습니다. 승인되면 원래 결제 수단으로 돌려 드리며, 카드 환불은 명세서에 반영되기까지 청구 주기가 한 번 더 걸릴 수 있습니다. 스토어 크레딧으로 결제했다면 잔액은 바로 복구됩니다. 2주가 지나도 환불이 없으면 지원팀에 문의하세요.",
  "마지막 업데이트: 2026.03.12",
  "프로로 업그레이드하면 프로젝트 무제한, 우선 지원, 고급 분석을 사용할 수 있습니다. 결제 설정에서 언제든 취소할 수 있습니다.",
  "아직 이메일을 확인하지 않았습니다. 가입할 때 보낸 확인 링크를 받은편지함에서 확인하세요. 링크는 24시간 뒤 만료되며, 아래에서 다시 받을 수 있습니다.",
  "무료 요금제는 API 요청이 시간당 1,000회로 제한됩니다. 넘으면 Retry-After 헤더와 함께 429 응답이 돌아옵니다. 유료 요금제는 한도가 더 높고 전담 지원이 있습니다. 웹훅은 대상이 2xx가 아니면 최대 세 번 재시도합니다.",
  "등록된 결제 수단이 없습니다.",
  "디자인 팀은 지난 분기에 고객 42명을 인터뷰한 뒤 결제 흐름을 다시 만들었습니다. 마지막 단계의 예상 밖 비용이 가장 큰 걸림돌이어서 배송비와 세금 안내를 앞으로 옮겼습니다. 초기 테스트에서 장바구니 이탈이 12% 줄었습니다. 지역별로 적용 중이라 계정이 옮겨지기 전에는 이전 흐름이 보일 수 있습니다.",
]

export default function DrawerExample() {
  return (
    <ExampleWrapper>
      <DrawerDemo />
      <DrawerSwipeHandleExample />
      <DrawerPosition />
      <DrawerCustomWidthAndHeight />
      <DrawerScrollable />
      <DrawerSnapPoints />
      <DrawerNested />
      <DrawerNonModal />
      <DrawerRtl />
    </ExampleWrapper>
  )
}

function DrawerDemo() {
  return (
    <Example title="데모">
      <div className="flex flex-wrap gap-2">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            서랍 열기
          </DrawerTrigger>
          <DrawerContent>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            머리글
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>프로필 편집</DrawerTitle>
              <DrawerDescription>
                여기서 프로필을 수정하세요. 끝나면 저장을 누르세요.
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            바닥글
          </DrawerTrigger>
          <DrawerContent>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
            <DrawerFooter className="flex-row *:flex-1">
              <DrawerClose render={<Button variant="outline" />}>
                취소
              </DrawerClose>
              <Button>제출</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            머리글과 바닥글
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>프로필 편집</DrawerTitle>
              <DrawerDescription>
                여기서 프로필을 수정하세요. 끝나면 저장을 누르세요.
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
            <DrawerFooter className="flex-row *:flex-1">
              <DrawerClose render={<Button variant="outline" />}>
                취소
              </DrawerClose>
              <Button>제출</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            가장자리까지
          </DrawerTrigger>
          <DrawerContent>
            <div className="h-80 w-full bg-blue-200" />
          </DrawerContent>
        </Drawer>
      </div>
    </Example>
  )
}

function DrawerSwipeHandleExample() {
  return (
    <Example title="스와이프 손잡이">
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side} showSwipeHandle>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {{
                up: "위",
                right: "오른쪽",
                down: "아래",
                left: "왼쪽",
              }[side]}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="capitalize">서랍</DrawerTitle>
                <DrawerDescription>
                  스와이프 손잡이가 있는 서랍입니다.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerCustomWidthAndHeight() {
  return (
    <Example title="너비와 높이 지정">
      <div className="flex flex-wrap gap-2">
        <Drawer swipeDirection="down">
          <DrawerTrigger render={<Button variant="outline" />}>
            아래
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=down]:h-64">
            <DrawerHeader>
              <DrawerTitle>아래 서랍</DrawerTitle>
              <DrawerDescription>
                높이를 지정한 서랍입니다.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade scrollbar-thin overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                닫기
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="up">
          <DrawerTrigger render={<Button variant="outline" />}>
            위
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=up]:h-[50vh]">
            <DrawerHeader>
              <DrawerTitle>위쪽 서랍</DrawerTitle>
              <DrawerDescription>
                높이를 지정한 서랍입니다.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                닫기
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="left">
          <DrawerTrigger render={<Button variant="outline" />}>
            왼쪽
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=left]:w-xl">
            <DrawerHeader>
              <DrawerTitle>왼쪽 서랍</DrawerTitle>
              <DrawerDescription>너비를 지정한 서랍입니다.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                닫기
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>
            오른쪽
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=right]:w-xs">
            <DrawerHeader>
              <DrawerTitle>오른쪽 서랍</DrawerTitle>
              <DrawerDescription>너비를 지정한 서랍입니다.</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                닫기
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </Example>
  )
}

const DRAWER_SIDES = ["up", "right", "down", "left"] as const

function DrawerPosition() {
  return (
    <Example title="위치">
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side}>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {{
                up: "위",
                right: "오른쪽",
                down: "아래",
                left: "왼쪽",
              }[side]}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>목표 이동</DrawerTitle>
                <DrawerDescription>
                  하루 활동 목표를 설정하세요.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
              <DrawerFooter className="flex-row *:flex-1">
                <DrawerClose render={<Button variant="outline" />}>
                  취소
                </DrawerClose>
                <Button>제출</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerScrollable() {
  return (
    <Example title="스크롤되는 내용">
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side}>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {{
                up: "위",
                right: "오른쪽",
                down: "아래",
                left: "왼쪽",
              }[side]}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>목표 이동</DrawerTitle>
                <DrawerDescription>
                  하루 활동 목표를 설정하세요.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 scroll-fade overflow-y-auto p-4">
                {Array.from({ length: 20 }).map((_, index) => (
                  <p
                    key={index}
                    className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                  >
                    {PARAGRAPHS[index % PARAGRAPHS.length]}
                  </p>
                ))}
              </div>
              <DrawerFooter className="flex-row *:flex-1">
                <DrawerClose render={<Button variant="outline" />}>
                  취소
                </DrawerClose>
                <Button>제출</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

const SNAP_POINTS = ["31rem", 1]

function DrawerSnapPoints() {
  return (
    <Example title="스냅 지점">
      <Drawer snapPoints={SNAP_POINTS} showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>
          스냅 서랍 열기
        </DrawerTrigger>
        <DrawerContent className="max-h-[calc(100dvh-1rem)]">
          <DrawerHeader>
            <DrawerTitle>스냅 지점</DrawerTitle>
            <DrawerDescription>
              서랍을 끌어 짧게 엿보기와 거의 전체 높이 사이를 전환하세요.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid flex-1 scroll-fade gap-3 overflow-y-auto p-4">
            {Array.from({ length: 16 }).map((_, index) => (
              <div key={index} className="h-12 bg-muted" />
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </Example>
  )
}

function DrawerNested() {
  return (
    <Example title="중첩">
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side} showSwipeHandle>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {{
                up: "위",
                right: "오른쪽",
                down: "아래",
                left: "왼쪽",
              }[side]}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="capitalize">
                  {{
                    up: "위",
                    right: "오른쪽",
                    down: "아래",
                    left: "왼쪽",
                  }[side]}{" "}
                  서랍
                </DrawerTitle>
                <DrawerDescription>
                  같은 방향에서 서랍을 하나 더 엽니다.
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
              <DrawerFooter>
                <Drawer swipeDirection={side}>
                  <DrawerTrigger render={<Button />}>
                    중첩 서랍 열기
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>중첩 서랍</DrawerTitle>
                      <DrawerDescription>
                        부모 서랍은 이 서랍 뒤에 그대로 남아 있습니다.
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="flex-1 p-4">
                      <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
                    </div>
                    <DrawerFooter>
                      <Drawer swipeDirection={side}>
                        <DrawerTrigger render={<Button />}>
                          세 번째 서랍 열기
                        </DrawerTrigger>
                        <DrawerContent>
                          <DrawerHeader>
                            <DrawerTitle>세 번째 서랍</DrawerTitle>
                            <DrawerDescription>
                              쌓인 서랍 중 가장 앞에 있는 서랍입니다.
                            </DrawerDescription>
                          </DrawerHeader>
                          <div className="flex-1 p-4">
                            <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
                          </div>
                          <DrawerFooter>
                            <DrawerClose render={<Button variant="outline" />}>
                              닫기
                            </DrawerClose>
                          </DrawerFooter>
                        </DrawerContent>
                      </Drawer>
                      <DrawerClose render={<Button variant="outline" />}>
                        닫기
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
                <DrawerClose render={<Button variant="outline" />}>
                  닫기
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerNonModal() {
  return (
    <Example title="비모달">
      <Drawer modal={false} disablePointerDismissal swipeDirection="right">
        <DrawerTrigger render={<Button variant="outline" />}>
          비모달
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>비모달 서랍</DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 p-4">
            <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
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

function DrawerRtl() {
  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            فتح الدرج
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>تعديل الملف الشخصي</DrawerTitle>
              <DrawerDescription>
                عدّل بياناتك هنا ثم احفظ التغييرات.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                إغلاق
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </DirectionProvider>
    </Example>
  )
}
