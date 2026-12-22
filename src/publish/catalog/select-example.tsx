import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ChartLineIcon, ChartBarIcon, ChartPieIcon } from "lucide-react"

export default function SelectExample() {
  return (
    <ExampleWrapper>
      <SelectBasic />
      <SelectSides />
      <SelectWithIcons />
      <SelectWithGroups />
      <SelectLargeList />
      <SelectMultiple />
      <SelectSizes />
      <SelectPlan />
      <SelectWithButton />
      <SelectItemAligned />
      <SelectWithField />
      <SelectInvalid />
      <SelectInline />
      <SelectDisabled />
      <SelectInDialog />
      <SelectRtl />
    </ExampleWrapper>
  )
}

function SelectBasic() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes" },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="기본">
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectSides() {
  const items = [
    { label: "선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
  ]
  return (
    <Example title="방향" containerClassName="col-span-2">
      <div className="flex flex-wrap justify-center gap-2">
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
          <Select key={side} items={items}>
            <SelectTrigger className="w-28 capitalize">
              <SelectValue
                placeholder={
                  {
                    "inline-start": "인라인 시작",
                    left: "왼쪽",
                    top: "위",
                    bottom: "아래",
                    right: "오른쪽",
                    "inline-end": "인라인 끝",
                  }[side]
                }
              />
            </SelectTrigger>
            <SelectContent side={side} alignItemWithTrigger={false}>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        ))}
      </div>
    </Example>
  )
}

function SelectWithIcons() {
  const items = [
    {
      label: (
        <>
          <ChartLineIcon
          />
          차트 유형
        </>
      ),
      value: null,
    },
    {
      label: (
        <>
          <ChartLineIcon
          />
          줄
        </>
      ),
      value: "line",
    },
    {
      label: (
        <>
          <ChartBarIcon
          />
          막대
        </>
      ),
      value: "bar",
    },
    {
      label: (
        <>
          <ChartPieIcon
          />
          원형
        </>
      ),
      value: "pie",
    },
  ]
  return (
    <Example title="아이콘 포함">
      <div className="flex flex-col gap-4">
        <Select items={items}>
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select items={items}>
          <SelectTrigger size="default">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function SelectWithGroups() {
  const fruits = [
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
  ]
  const vegetables = [
    { label: "당근", value: "carrot" },
    { label: "브로콜리", value: "broccoli" },
    { label: "시금치", value: "spinach" },
  ]
  const allItems = [
    { label: "과일 선택", value: null },
    ...fruits,
    ...vegetables,
  ]
  return (
    <Example title="그룹과 레이블 포함">
      <Select items={allItems}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>과일</SelectLabel>
            {fruits.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>채소</SelectLabel>
            {vegetables.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectLargeList() {
  const items = [
    { label: "항목 선택", value: null },
    ...Array.from({ length: 100 }).map((_, i) => ({
      label: `항목 ${i}`,
      value: `item-${i}`,
    })),
  ]
  return (
    <Example title="긴 목록">
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectSizes() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
  ]
  return (
    <Example title="크기">
      <div className="flex flex-col gap-4">
        <Select items={items}>
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select items={items}>
          <SelectTrigger size="default">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Example>
  )
}

function SelectWithButton() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
  ]
  return (
    <Example title="버튼 포함">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Select items={items}>
            <SelectTrigger size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            제출
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Select items={items}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline">제출</Button>
        </div>
      </div>
    </Example>
  )
}

function SelectItemAligned() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes", disabled: true },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="정렬된 항목">
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={true}>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectWithField() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes" },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="필드 포함">
      <Field>
        <FieldLabel htmlFor="select-fruit">좋아하는 과일</FieldLabel>
        <Select items={items}>
          <SelectTrigger id="select-fruit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <FieldDescription>
          목록에서 좋아하는 과일을 고르세요.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function SelectInvalid() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes" },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="잘못됨">
      <div className="flex flex-col gap-4">
        <Select items={items}>
          <SelectTrigger aria-invalid="true">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Field data-invalid>
          <FieldLabel htmlFor="select-fruit-invalid">좋아하는 과일</FieldLabel>
          <Select items={items}>
            <SelectTrigger id="select-fruit-invalid" aria-invalid>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError errors={[{ message: "과일을 선택하세요." }]} />
        </Field>
      </div>
    </Example>
  )
}

function SelectInline() {
  const items = [
    { label: "필터", value: null },
    { label: "전체", value: "all" },
    { label: "활성", value: "active" },
    { label: "비활성", value: "inactive" },
  ]
  return (
    <Example title="입력과 기본 선택">
      <div className="flex items-center gap-2">
        <Input placeholder="검색..." className="flex-1" />
        <Select items={items}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <NativeSelect className="w-[140px]">
          <NativeSelectOption value="">정렬 기준</NativeSelectOption>
          <NativeSelectOption value="name">이름</NativeSelectOption>
          <NativeSelectOption value="date">날짜</NativeSelectOption>
          <NativeSelectOption value="status">상태</NativeSelectOption>
        </NativeSelect>
      </div>
    </Example>
  )
}

function SelectDisabled() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes", disabled: true },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="비활성">
      <Select items={items} disabled>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

const plans = [
  {
    name: "스타터",
    description: "시작하는 개인에게 알맞습니다.",
  },
  {
    name: "프로페셔널",
    description: "성장하는 팀과 회사에 알맞습니다.",
  },
  {
    name: "엔터프라이즈",
    description: "큰 조직을 위한 고급 기능입니다.",
  },
]

function SelectPlan() {
  return (
    <Example title="구독 요금제">
      <Select
        defaultValue={plans[0]}
        itemToStringValue={(plan: (typeof plans)[number]) => plan.name}
      >
        <SelectTrigger className="h-auto! w-72">
          <SelectValue>
            {(value: (typeof plans)[number]) => <SelectPlanItem plan={value} />}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {plans.map((plan) => (
              <SelectItem key={plan.name} value={plan}>
                <SelectPlanItem plan={plan} />
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectPlanItem({ plan }: { plan: (typeof plans)[number] }) {
  return (
    <Item size="xs" className="w-full p-0">
      <ItemContent className="gap-0 normal-case">
        <ItemTitle className="font-sans">{plan.name}</ItemTitle>
        <ItemDescription className="text-xs font-normal tracking-normal">
          {plan.description}
        </ItemDescription>
      </ItemContent>
    </Item>
  )
}

function SelectMultiple() {
  const items = [
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes" },
    { label: "파인애플", value: "pineapple" },
    { label: "딸기", value: "strawberry" },
    { label: "수박", value: "watermelon" },
  ]
  return (
    <Example title="다중 선택">
      <Select items={items} multiple defaultValue={[]}>
        <SelectTrigger className="w-72">
          <SelectValue>
            {(value: string[]) => {
              if (value.length === 0) {
                return "과일 선택"
              }
              if (value.length === 1) {
                return items.find((item) => item.value === value[0])?.label
              }
              return `과일 ${value.length}개 선택`
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Example>
  )
}

function SelectRtl() {
  const items = [
    { label: "اختر فاكهة", value: null },
    { label: "تفاح", value: "apple" },
    { label: "موز", value: "banana" },
    { label: "عنب", value: "grapes" },
  ]

  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Select items={items}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </DirectionProvider>
    </Example>
  )
}

function SelectInDialog() {
  const items = [
    { label: "과일 선택", value: null },
    { label: "사과", value: "apple" },
    { label: "바나나", value: "banana" },
    { label: "블루베리", value: "blueberry" },
    { label: "포도", value: "grapes" },
    { label: "파인애플", value: "pineapple" },
  ]
  return (
    <Example title="대화상자 안">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>선택 예제</DialogTitle>
            <DialogDescription>
              아래 선택에서 과일을 고르세요.
            </DialogDescription>
          </DialogHeader>
          <Select items={items}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
