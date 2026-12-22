import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteStatus,
} from "@/components/ui/autocomplete"
import { DirectionProvider } from "@/components/ui/direction"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

const tags = [
  { id: "t1", value: "기능" },
  { id: "t2", value: "수정" },
  { id: "t3", value: "버그" },
  { id: "t4", value: "문서" },
  { id: "t5", value: "내부" },
  { id: "t6", value: "모바일" },
  { id: "c1", value: "컴포넌트: 아코디언" },
  { id: "c2", value: "컴포넌트: 자동완성" },
  { id: "c3", value: "컴포넌트: 체크박스" },
  { id: "c4", value: "컴포넌트: 대화상자" },
  { id: "c5", value: "컴포넌트: 미터" },
  { id: "c6", value: "컴포넌트: 툴바" },
] as const

type Tag = (typeof tags)[number]

const groupedTags = [
  {
    value: "과일",
    items: ["사과", "바나나", "오렌지", "포도"],
  },
  {
    value: "채소",
    items: ["당근", "상추", "시금치", "오이"],
  },
]

const cities = [
  "서울",
  "부산",
  "대구",
  "인천",
  "광주",
  "대전",
  "울산",
  "세종",
  "수원",
  "제주",
]

export default function AutocompleteExample() {
  return (
    <ExampleWrapper>
      <AutocompleteBasic />
      <AutocompleteInline />
      <AutocompleteGroups />
      <AutocompleteDisabled />
      <AutocompleteEmptyState />
      <AutocompleteFreeText />
      <AutocompleteAsync />
      <AutocompleteCities />
      <AutocompleteRtl />
    </ExampleWrapper>
  )
}

function AutocompleteBasic() {
  return (
    <Example title="기본">
      <Field>
        <FieldLabel htmlFor="autocomplete-basic">태그 검색</FieldLabel>
        <Autocomplete items={tags} itemToStringValue={(tag: Tag) => tag.value}>
          <AutocompleteInput id="autocomplete-basic" placeholder="예: 기능" />
          <AutocompleteContent>
            <AutocompleteEmpty>일치하는 태그가 없습니다.</AutocompleteEmpty>
            <AutocompleteList>
              {(tag: Tag) => (
                <AutocompleteItem key={tag.id} value={tag}>
                  {tag.value}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteInline() {
  return (
    <Example title="인라인 자동완성">
      <Field>
        <FieldLabel htmlFor="autocomplete-inline">태그 검색</FieldLabel>
        <Autocomplete
          items={tags}
          mode="both"
          itemToStringValue={(tag: Tag) => tag.value}
        >
          <AutocompleteInput id="autocomplete-inline" placeholder="예: 기능" />
          <AutocompleteContent>
            <AutocompleteList>
              {(tag: Tag) => (
                <AutocompleteItem key={tag.id} value={tag}>
                  {tag.value}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <FieldDescription>
          화살표로 항목을 옮기면 입력값이 함께 채워집니다.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function AutocompleteGroups() {
  return (
    <Example title="그룹">
      <Field>
        <FieldLabel htmlFor="autocomplete-groups">식재료</FieldLabel>
        <Autocomplete items={groupedTags}>
          <AutocompleteInput id="autocomplete-groups" placeholder="검색" />
          <AutocompleteContent>
            <AutocompleteEmpty>결과가 없습니다.</AutocompleteEmpty>
            <AutocompleteList>
              {(group: (typeof groupedTags)[number]) => (
                <AutocompleteGroup key={group.value} items={group.items}>
                  <AutocompleteLabel>{group.value}</AutocompleteLabel>
                  <AutocompleteCollection>
                    {(item: string) => (
                      <AutocompleteItem key={item} value={item}>
                        {item}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteDisabled() {
  return (
    <Example title="비활성">
      <Field data-disabled={true}>
        <FieldLabel htmlFor="autocomplete-disabled">태그 검색</FieldLabel>
        <Autocomplete items={tags} itemToStringValue={(tag: Tag) => tag.value}>
          <AutocompleteInput
            id="autocomplete-disabled"
            placeholder="비활성"
            disabled
          />
          <AutocompleteContent>
            <AutocompleteList>
              {(tag: Tag) => (
                <AutocompleteItem key={tag.id} value={tag}>
                  {tag.value}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteEmptyState() {
  return (
    <Example title="빈 결과">
      <Field>
        <FieldLabel htmlFor="autocomplete-empty">없는 값 검색</FieldLabel>
        <Autocomplete items={tags} defaultValue="없는태그" itemToStringValue={(tag: Tag) => tag.value}>
          <AutocompleteInput id="autocomplete-empty" placeholder="검색" />
          <AutocompleteContent>
            <AutocompleteEmpty>일치하는 태그가 없습니다.</AutocompleteEmpty>
            <AutocompleteList>
              {(tag: Tag) => (
                <AutocompleteItem key={tag.id} value={tag}>
                  {tag.value}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteFreeText() {
  return (
    <Example title="자유 입력">
      <Field>
        <FieldLabel htmlFor="autocomplete-free">검색어</FieldLabel>
        <Autocomplete items={cities} mode="none">
          <AutocompleteInput
            id="autocomplete-free"
            placeholder="목록에 없는 값도 입력할 수 있습니다"
          />
          <AutocompleteContent>
            <AutocompleteList>
              {(city: string) => (
                <AutocompleteItem key={city} value={city}>
                  {city}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <FieldDescription>
          자동완성은 선택값을 고정하지 않고 입력 내용을 그대로 둡니다.
        </FieldDescription>
      </Field>
    </Example>
  )
}

function AutocompleteAsync() {
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<string[]>([])
  const [pending, setPending] = React.useState(false)

  React.useEffect(() => {
    if (!query) {
      setResults([])
      setPending(false)
      return
    }

    setPending(true)
    const timer = window.setTimeout(() => {
      setResults(
        cities.filter((city) => city.includes(query) || query.includes(city))
      )
      setPending(false)
    }, 400)

    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Example title="비동기 검색">
      <Field>
        <FieldLabel htmlFor="autocomplete-async">도시</FieldLabel>
        <Autocomplete
          items={results}
          value={query}
          onValueChange={setQuery}
          filter={null}
        >
          <AutocompleteInput id="autocomplete-async" placeholder="도시 이름" />
          <AutocompleteContent>
            <AutocompleteStatus>
              {pending ? (
                <span className="inline-flex items-center gap-2">
                  <Spinner className="size-3.5" />
                  검색 중…
                </span>
              ) : query && results.length === 0 ? (
                "검색 결과가 없습니다."
              ) : null}
            </AutocompleteStatus>
            <AutocompleteList>
              {(city: string) => (
                <AutocompleteItem key={city} value={city}>
                  {city}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteCities() {
  return (
    <Example title="도시 목록">
      <Field>
        <FieldLabel htmlFor="autocomplete-cities">근무지</FieldLabel>
        <Autocomplete items={cities} autoHighlight>
          <AutocompleteInput id="autocomplete-cities" placeholder="도시 선택" />
          <AutocompleteContent>
            <AutocompleteEmpty>일치하는 도시가 없습니다.</AutocompleteEmpty>
            <AutocompleteList>
              {(city: string) => (
                <AutocompleteItem key={city} value={city}>
                  {city}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </Example>
  )
}

function AutocompleteRtl() {
  const arabicCities = ["القاهرة", "دبي", "الرياض", "بيروت", "عمّان"]

  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Field>
          <FieldLabel htmlFor="autocomplete-rtl">مدينة العمل</FieldLabel>
          <Autocomplete items={arabicCities} autoHighlight>
            <AutocompleteInput id="autocomplete-rtl" placeholder="اختر مدينة" />
            <AutocompleteContent>
              <AutocompleteEmpty>لا توجد مدن مطابقة.</AutocompleteEmpty>
              <AutocompleteList>
                {(city: string) => (
                  <AutocompleteItem key={city} value={city}>
                    {city}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
        </Field>
      </DirectionProvider>
    </Example>
  )
}
