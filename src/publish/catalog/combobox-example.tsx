import * as React from "react"
import { toast } from "sonner"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GlobeIcon, ChevronDownIcon } from "lucide-react"

export default function ComboboxExample() {
  return (
    <ExampleWrapper>
      <ComboboxBasic />
      <ComboboxDisabled />
      <ComboboxSides />
      <ComboboxInvalid />
      <ComboboxWithClear />
      <ComboboxAutoHighlight />
      <ComboboxWithGroups />
      <ComboboxWithGroupsAndSeparator />
      <ComboboxLargeList />
      <ComboxboxInputAddon />
      <ComboboxInPopup />
      <ComboboxWithForm />
      <ComboboxMultiple />
      <ComboboxMultipleDisabled />
      <ComboboxMultipleInvalid />
      <ComboboxMultipleNoRemove />
      <ComboboxWithCustomItems />
      <ComboboxInDialog />
      <ComboboxWithOtherInputs />
      <ComboboxDisabledItems />
      <ComboboxRtl />
    </ExampleWrapper>
  )
}

const frameworks = [
  "Next.js",
  "스벨트킷",
  "Nuxt.js",
  "리믹스",
  "아스트로",
] as const

const countries = [
  { code: "", value: "", continent: "", label: "국가 선택" },
  { code: "af", value: "afghanistan", label: "아프가니스탄", continent: "아시아" },
  { code: "al", value: "albania", label: "알바니아", continent: "유럽" },
  { code: "dz", value: "algeria", label: "알제리", continent: "아프리카" },
  { code: "ad", value: "andorra", label: "안도라", continent: "유럽" },
  { code: "ao", value: "angola", label: "앙골라", continent: "아프리카" },
  {
    code: "ar",
    value: "argentina",
    label: "아르헨티나",
    continent: "남미",
  },
  { code: "am", value: "armenia", label: "아르메니아", continent: "아시아" },
  { code: "au", value: "australia", label: "호주", continent: "오세아니아" },
  { code: "at", value: "austria", label: "오스트리아", continent: "유럽" },
  { code: "az", value: "azerbaijan", label: "아제르바이잔", continent: "아시아" },
  {
    code: "bs",
    value: "bahamas",
    label: "바하마",
    continent: "북미",
  },
  { code: "bh", value: "bahrain", label: "바레인", continent: "아시아" },
  { code: "bd", value: "bangladesh", label: "방글라데시", continent: "아시아" },
  {
    code: "bb",
    value: "barbados",
    label: "바베이도스",
    continent: "북미",
  },
  { code: "by", value: "belarus", label: "벨라루스", continent: "유럽" },
  { code: "be", value: "belgium", label: "벨기에", continent: "유럽" },
  { code: "bz", value: "belize", label: "벨리즈", continent: "북미" },
  { code: "bj", value: "benin", label: "베냉", continent: "아프리카" },
  { code: "bt", value: "bhutan", label: "부탄", continent: "아시아" },
  {
    code: "bo",
    value: "bolivia",
    label: "볼리비아",
    continent: "남미",
  },
  {
    code: "ba",
    value: "bosnia-and-herzegovina",
    label: "보스니아 헤르체고비나",
    continent: "유럽",
  },
  { code: "bw", value: "botswana", label: "보츠와나", continent: "아프리카" },
  { code: "br", value: "brazil", label: "브라질", continent: "남미" },
  { code: "bn", value: "brunei", label: "브루나이", continent: "아시아" },
  { code: "bg", value: "bulgaria", label: "불가리아", continent: "유럽" },
  {
    code: "bf",
    value: "burkina-faso",
    label: "부르키나파소",
    continent: "아프리카",
  },
  { code: "bi", value: "burundi", label: "부룬디", continent: "아프리카" },
  { code: "kh", value: "cambodia", label: "캄보디아", continent: "아시아" },
  { code: "cm", value: "cameroon", label: "카메룬", continent: "아프리카" },
  { code: "ca", value: "canada", label: "캐나다", continent: "북미" },
  { code: "cv", value: "cape-verde", label: "카보베르데", continent: "아프리카" },
  {
    code: "cf",
    value: "central-african-republic",
    label: "중앙아프리카 공화국",
    continent: "아프리카",
  },
  { code: "td", value: "chad", label: "차드", continent: "아프리카" },
  { code: "cl", value: "chile", label: "칠레", continent: "남미" },
  { code: "cn", value: "china", label: "중국", continent: "아시아" },
  {
    code: "co",
    value: "colombia",
    label: "콜롬비아",
    continent: "남미",
  },
  { code: "km", value: "comoros", label: "코모로", continent: "아프리카" },
  { code: "cg", value: "congo", label: "콩고", continent: "아프리카" },
  {
    code: "cr",
    value: "costa-rica",
    label: "코스타리카",
    continent: "북미",
  },
  { code: "hr", value: "croatia", label: "크로아티아", continent: "유럽" },
  { code: "cu", value: "cuba", label: "쿠바", continent: "북미" },
  { code: "cy", value: "cyprus", label: "키프로스", continent: "아시아" },
  {
    code: "cz",
    value: "czech-republic",
    label: "체코",
    continent: "유럽",
  },
  { code: "dk", value: "denmark", label: "덴마크", continent: "유럽" },
  { code: "dj", value: "djibouti", label: "지부티", continent: "아프리카" },
  {
    code: "dm",
    value: "dominica",
    label: "도미니카",
    continent: "북미",
  },
  {
    code: "do",
    value: "dominican-republic",
    label: "도미니카 공화국",
    continent: "북미",
  },
  {
    code: "ec",
    value: "ecuador",
    label: "에콰도르",
    continent: "남미",
  },
  { code: "eg", value: "egypt", label: "이집트", continent: "아프리카" },
  {
    code: "sv",
    value: "el-salvador",
    label: "엘살바도르",
    continent: "북미",
  },
  {
    code: "gq",
    value: "equatorial-guinea",
    label: "적도 기니",
    continent: "아프리카",
  },
  { code: "er", value: "eritrea", label: "에리트레아", continent: "아프리카" },
  { code: "ee", value: "estonia", label: "에스토니아", continent: "유럽" },
  { code: "et", value: "ethiopia", label: "에티오피아", continent: "아프리카" },
  { code: "fj", value: "fiji", label: "피지", continent: "오세아니아" },
  { code: "fi", value: "finland", label: "핀란드", continent: "유럽" },
  { code: "fr", value: "france", label: "프랑스", continent: "유럽" },
  { code: "ga", value: "gabon", label: "가봉", continent: "아프리카" },
  { code: "gm", value: "gambia", label: "감비아", continent: "아프리카" },
  { code: "ge", value: "georgia", label: "조지아", continent: "아시아" },
  { code: "de", value: "germany", label: "독일", continent: "유럽" },
  { code: "gh", value: "ghana", label: "가나", continent: "아프리카" },
  { code: "gr", value: "greece", label: "그리스", continent: "유럽" },
  {
    code: "gd",
    value: "grenada",
    label: "그레나다",
    continent: "북미",
  },
  {
    code: "gt",
    value: "guatemala",
    label: "과테말라",
    continent: "북미",
  },
  { code: "gn", value: "guinea", label: "기니", continent: "아프리카" },
  {
    code: "gw",
    value: "guinea-bissau",
    label: "기니비사우",
    continent: "아프리카",
  },
  { code: "gy", value: "guyana", label: "가이아나", continent: "남미" },
  { code: "ht", value: "haiti", label: "아이티", continent: "북미" },
  {
    code: "hn",
    value: "honduras",
    label: "온두라스",
    continent: "북미",
  },
  { code: "hu", value: "hungary", label: "헝가리", continent: "유럽" },
  { code: "is", value: "iceland", label: "아이슬란드", continent: "유럽" },
  { code: "in", value: "india", label: "인도", continent: "아시아" },
  { code: "id", value: "indonesia", label: "인도네시아", continent: "아시아" },
  { code: "ir", value: "iran", label: "이란", continent: "아시아" },
  { code: "iq", value: "iraq", label: "이라크", continent: "아시아" },
  { code: "ie", value: "ireland", label: "아일랜드", continent: "유럽" },
  { code: "il", value: "israel", label: "이스라엘", continent: "아시아" },
  { code: "it", value: "italy", label: "이탈리아", continent: "유럽" },
  {
    code: "jm",
    value: "jamaica",
    label: "자메이카",
    continent: "북미",
  },
  { code: "jp", value: "japan", label: "일본", continent: "아시아" },
  { code: "jo", value: "jordan", label: "요르단", continent: "아시아" },
  { code: "kz", value: "kazakhstan", label: "카자흐스탄", continent: "아시아" },
  { code: "ke", value: "kenya", label: "케냐", continent: "아프리카" },
  { code: "kw", value: "kuwait", label: "쿠웨이트", continent: "아시아" },
  { code: "kg", value: "kyrgyzstan", label: "키르기스스탄", continent: "아시아" },
  { code: "la", value: "laos", label: "라오스", continent: "아시아" },
  { code: "lv", value: "latvia", label: "라트비아", continent: "유럽" },
  { code: "lb", value: "lebanon", label: "레바논", continent: "아시아" },
  { code: "ls", value: "lesotho", label: "레소토", continent: "아프리카" },
  { code: "lr", value: "liberia", label: "라이베리아", continent: "아프리카" },
  { code: "ly", value: "libya", label: "리비아", continent: "아프리카" },
  {
    code: "li",
    value: "liechtenstein",
    label: "리히텐슈타인",
    continent: "유럽",
  },
  { code: "lt", value: "lithuania", label: "리투아니아", continent: "유럽" },
  { code: "lu", value: "luxembourg", label: "룩셈부르크", continent: "유럽" },
  { code: "mg", value: "madagascar", label: "마다가스카르", continent: "아프리카" },
  { code: "mw", value: "malawi", label: "말라위", continent: "아프리카" },
  { code: "my", value: "malaysia", label: "말레이시아", continent: "아시아" },
  { code: "mv", value: "maldives", label: "몰디브", continent: "아시아" },
  { code: "ml", value: "mali", label: "말리", continent: "아프리카" },
  { code: "mt", value: "malta", label: "몰타", continent: "유럽" },
  {
    code: "mh",
    value: "marshall-islands",
    label: "마셜 제도",
    continent: "오세아니아",
  },
  { code: "mr", value: "mauritania", label: "모리타니", continent: "아프리카" },
  { code: "mu", value: "mauritius", label: "모리셔스", continent: "아프리카" },
  { code: "mx", value: "mexico", label: "멕시코", continent: "북미" },
  {
    code: "fm",
    value: "micronesia",
    label: "미크로네시아",
    continent: "오세아니아",
  },
  { code: "md", value: "moldova", label: "몰도바", continent: "유럽" },
  { code: "mc", value: "monaco", label: "모나코", continent: "유럽" },
  { code: "mn", value: "mongolia", label: "몽골", continent: "아시아" },
  { code: "me", value: "montenegro", label: "몬테네그로", continent: "유럽" },
  { code: "ma", value: "morocco", label: "모로코", continent: "아프리카" },
  { code: "mz", value: "mozambique", label: "모잠비크", continent: "아프리카" },
  { code: "mm", value: "myanmar", label: "미얀마", continent: "아시아" },
  { code: "na", value: "namibia", label: "나미비아", continent: "아프리카" },
  { code: "nr", value: "nauru", label: "나우루", continent: "오세아니아" },
  { code: "np", value: "nepal", label: "네팔", continent: "아시아" },
  {
    code: "nl",
    value: "netherlands",
    label: "네덜란드",
    continent: "유럽",
  },
  {
    code: "nz",
    value: "new-zealand",
    label: "뉴질랜드",
    continent: "오세아니아",
  },
  {
    code: "ni",
    value: "nicaragua",
    label: "니카라과",
    continent: "북미",
  },
  { code: "ne", value: "niger", label: "니제르", continent: "아프리카" },
  { code: "ng", value: "nigeria", label: "나이지리아", continent: "아프리카" },
  { code: "kp", value: "north-korea", label: "북한", continent: "아시아" },
  {
    code: "mk",
    value: "north-macedonia",
    label: "북마케도니아",
    continent: "유럽",
  },
  { code: "no", value: "norway", label: "노르웨이", continent: "유럽" },
  { code: "om", value: "oman", label: "오만", continent: "아시아" },
  { code: "pk", value: "pakistan", label: "파키스탄", continent: "아시아" },
  { code: "pw", value: "palau", label: "팔라우", continent: "오세아니아" },
  { code: "ps", value: "palestine", label: "팔레스타인", continent: "아시아" },
  { code: "pa", value: "panama", label: "파나마", continent: "북미" },
  {
    code: "pg",
    value: "papua-new-guinea",
    label: "파푸아뉴기니",
    continent: "오세아니아",
  },
  {
    code: "py",
    value: "paraguay",
    label: "파라과이",
    continent: "남미",
  },
  { code: "pe", value: "peru", label: "페루", continent: "남미" },
  { code: "ph", value: "philippines", label: "필리핀", continent: "아시아" },
  { code: "pl", value: "poland", label: "폴란드", continent: "유럽" },
  { code: "pt", value: "portugal", label: "포르투갈", continent: "유럽" },
  { code: "qa", value: "qatar", label: "카타르", continent: "아시아" },
  { code: "ro", value: "romania", label: "루마니아", continent: "유럽" },
  { code: "ru", value: "russia", label: "러시아", continent: "유럽" },
  { code: "rw", value: "rwanda", label: "르완다", continent: "아프리카" },
  { code: "ws", value: "samoa", label: "사모아", continent: "오세아니아" },
  { code: "sm", value: "san-marino", label: "산마리노", continent: "유럽" },
  {
    code: "sa",
    value: "saudi-arabia",
    label: "사우디아라비아",
    continent: "아시아",
  },
  { code: "sn", value: "senegal", label: "세네갈", continent: "아프리카" },
  { code: "rs", value: "serbia", label: "세르비아", continent: "유럽" },
  { code: "sc", value: "seychelles", label: "세이셸", continent: "아프리카" },
  {
    code: "sl",
    value: "sierra-leone",
    label: "시에라리온",
    continent: "아프리카",
  },
  { code: "sg", value: "singapore", label: "싱가포르", continent: "아시아" },
  { code: "sk", value: "slovakia", label: "슬로바키아", continent: "유럽" },
  { code: "si", value: "slovenia", label: "슬로베니아", continent: "유럽" },
  {
    code: "sb",
    value: "solomon-islands",
    label: "솔로몬 제도",
    continent: "오세아니아",
  },
  { code: "so", value: "somalia", label: "소말리아", continent: "아프리카" },
  {
    code: "za",
    value: "south-africa",
    label: "남아프리카 공화국",
    continent: "아프리카",
  },
  { code: "kr", value: "south-korea", label: "대한민국", continent: "아시아" },
  {
    code: "ss",
    value: "south-sudan",
    label: "남수단",
    continent: "아프리카",
  },
  { code: "es", value: "spain", label: "스페인", continent: "유럽" },
  { code: "lk", value: "sri-lanka", label: "스리랑카", continent: "아시아" },
  { code: "sd", value: "sudan", label: "수단", continent: "아프리카" },
  {
    code: "sr",
    value: "suriname",
    label: "수리남",
    continent: "남미",
  },
  { code: "se", value: "sweden", label: "스웨덴", continent: "유럽" },
  {
    code: "ch",
    value: "switzerland",
    label: "스위스",
    continent: "유럽",
  },
  { code: "sy", value: "syria", label: "시리아", continent: "아시아" },
  { code: "tw", value: "taiwan", label: "대만", continent: "아시아" },
  { code: "tj", value: "tajikistan", label: "타지키스탄", continent: "아시아" },
  { code: "tz", value: "tanzania", label: "탄자니아", continent: "아프리카" },
  { code: "th", value: "thailand", label: "태국", continent: "아시아" },
  { code: "tl", value: "timor-leste", label: "동티모르", continent: "아시아" },
  { code: "tg", value: "togo", label: "토고", continent: "아프리카" },
  { code: "to", value: "tonga", label: "통가", continent: "오세아니아" },
  {
    code: "tt",
    value: "trinidad-and-tobago",
    label: "트리니다드 토바고",
    continent: "북미",
  },
  { code: "tn", value: "tunisia", label: "튀니지", continent: "아프리카" },
  { code: "tr", value: "turkey", label: "튀르키예", continent: "아시아" },
  {
    code: "tm",
    value: "turkmenistan",
    label: "투르크메니스탄",
    continent: "아시아",
  },
  { code: "tv", value: "tuvalu", label: "투발루", continent: "오세아니아" },
  { code: "ug", value: "uganda", label: "우간다", continent: "아프리카" },
  { code: "ua", value: "ukraine", label: "우크라이나", continent: "유럽" },
  {
    code: "ae",
    value: "united-arab-emirates",
    label: "아랍에미리트",
    continent: "아시아",
  },
  {
    code: "gb",
    value: "united-kingdom",
    label: "영국",
    continent: "유럽",
  },
  {
    code: "us",
    value: "united-states",
    label: "미국",
    continent: "북미",
  },
  {
    code: "uy",
    value: "uruguay",
    label: "우루과이",
    continent: "남미",
  },
  { code: "uz", value: "uzbekistan", label: "우즈베키스탄", continent: "아시아" },
  { code: "vu", value: "vanuatu", label: "바누아투", continent: "오세아니아" },
  {
    code: "va",
    value: "vatican-city",
    label: "바티칸",
    continent: "유럽",
  },
  {
    code: "ve",
    value: "venezuela",
    label: "베네수엘라",
    continent: "남미",
  },
  { code: "vn", value: "vietnam", label: "베트남", continent: "아시아" },
  { code: "ye", value: "yemen", label: "예멘", continent: "아시아" },
  { code: "zm", value: "zambia", label: "잠비아", continent: "아프리카" },
  { code: "zw", value: "zimbabwe", label: "짐바브웨", continent: "아프리카" },
]

const timezones = [
  {
    value: "아메리카",
    items: [
      "(GMT-5) 뉴욕",
      "(GMT-8) 로스앤젤레스",
      "(GMT-6) 시카고",
      "(GMT-5) 토론토",
      "(GMT-8) 밴쿠버",
      "(GMT-3) 상파울루",
    ],
  },
  {
    value: "유럽",
    items: [
      "(GMT+0) 런던",
      "(GMT+1) 파리",
      "(GMT+1) 베를린",
      "(GMT+1) 로마",
      "(GMT+1) 마드리드",
      "(GMT+1) 암스테르담",
    ],
  },
  {
    value: "아시아/태평양",
    items: [
      "(GMT+9) 도쿄",
      "(GMT+8) 상하이",
      "(GMT+8) 싱가포르",
      "(GMT+4) 두바이",
      "(GMT+11) 시드니",
      "(GMT+9) 서울",
    ],
  },
] as const

function ComboboxBasic() {
  return (
    <Example title="기본">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="프레임워크 선택" />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxSides() {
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
          <Combobox key={side} items={frameworks}>
            <ComboboxInput
              placeholder={side.replace("-", " ")}
              className="w-32 **:data-[slot=input-group-control]:capitalize"
            />
            <ComboboxContent side={side}>
              <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        ))}
      </div>
    </Example>
  )
}

function ComboboxDisabled() {
  return (
    <Example title="비활성">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="프레임워크 선택" disabled />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

const disabledFrameworks = ["Nuxt.js", "리믹스"]

function ComboboxDisabledItems() {
  return (
    <Example title="비활성 항목">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="프레임워크 선택" />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem
                key={item}
                value={item}
                disabled={disabledFrameworks.includes(item)}
              >
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxInvalid() {
  return (
    <Example title="잘못됨">
      <div className="flex flex-col gap-4">
        <Combobox items={frameworks}>
          <ComboboxInput placeholder="프레임워크 선택" aria-invalid="true" />
          <ComboboxContent>
            <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Field data-invalid>
          <FieldLabel htmlFor="combobox-framework-invalid">
            프레임워크
          </FieldLabel>
          <Combobox items={frameworks}>
            <ComboboxInput
              id="combobox-framework-invalid"
              placeholder="프레임워크 선택"
              aria-invalid
            />
            <ComboboxContent>
              <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>올바른 프레임워크를 선택하세요.</FieldDescription>
          <FieldError errors={[{ message: "필수 항목입니다." }]} />
        </Field>
      </div>
    </Example>
  )
}

function ComboboxWithClear() {
  return (
    <Example title="지우기 버튼 포함">
      <Combobox items={frameworks} defaultValue={frameworks[0]}>
        <ComboboxInput placeholder="프레임워크 선택" showClear />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxWithGroups() {
  return (
    <Example title="그룹 포함">
      <Combobox items={timezones}>
        <ComboboxInput placeholder="시간대 선택" />
        <ComboboxContent>
          <ComboboxEmpty>시간대를 찾지 못했습니다.</ComboboxEmpty>
          <ComboboxList>
            {(group) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxWithGroupsAndSeparator() {
  return (
    <Example title="그룹과 구분선 포함">
      <Combobox items={timezones}>
        <ComboboxInput placeholder="시간대 선택" />
        <ComboboxContent>
          <ComboboxEmpty>시간대를 찾지 못했습니다.</ComboboxEmpty>
          <ComboboxList>
            {(group) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
                <ComboboxSeparator />
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxWithForm() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.target as HTMLFormElement)
    const framework = formData.get("framework") as string
    toast(`프레임워크를 ${framework}(으)로 선택했습니다.`)
  }

  return (
    <Example title="콤보박스가 있는 양식">
      <Card className="w-full max-w-sm" size="sm">
        <CardContent>
          <form
            id="form-with-combobox"
            className="w-full"
            onSubmit={handleSubmit}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="framework">프레임워크</FieldLabel>
                <Combobox items={frameworks}>
                  <ComboboxInput
                    id="framework"
                    name="framework"
                    placeholder="프레임워크 선택"
                    required
                  />
                  <ComboboxContent>
                    <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
                    <ComboboxList>
                      {(item) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Button type="submit" form="form-with-combobox">
            제출
          </Button>
        </CardFooter>
      </Card>
    </Example>
  )
}

const largeListItems = Array.from({ length: 100 }, (_, i) => `항목 ${i + 1}`)

function ComboboxLargeList() {
  return (
    <Example title="긴 목록 (100개)">
      <Combobox items={largeListItems}>
        <ComboboxInput placeholder="100개 항목에서 검색" />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxAutoHighlight() {
  return (
    <Example title="자동 강조 포함">
      <Combobox items={frameworks} autoHighlight>
        <ComboboxInput placeholder="프레임워크 선택" />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboxboxInputAddon() {
  return (
    <Example title="아이콘 애드온 포함">
      <Combobox items={timezones}>
        <ComboboxInput placeholder="시간대 선택">
          <InputGroupAddon>
            <GlobeIcon
            />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent alignOffset={-28} className="w-60">
          <ComboboxEmpty>시간대를 찾지 못했습니다.</ComboboxEmpty>
          <ComboboxList>
            {(group) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxInPopup() {
  return (
    <Example title="팝업 안의 콤보박스">
      <Combobox items={countries} defaultValue={countries[0]}>
        <ComboboxTrigger
          render={
            <Button
              variant="outline"
              className="w-64 justify-between font-normal"
            />
          }
        >
          <ComboboxValue />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput showTrigger={false} placeholder="검색" />
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item.code} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxMultiple() {
  const anchor = useComboboxAnchor()

  return (
    <Example title="다중 콤보박스">
      <Combobox
        multiple
        autoHighlight
        items={frameworks}
        defaultValue={[frameworks[0]]}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values) => (
              <React.Fragment>
                {values.map((value: string) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxMultipleDisabled() {
  const anchor = useComboboxAnchor()

  return (
    <Example title="다중 콤보박스 비활성">
      <Combobox
        multiple
        autoHighlight
        items={frameworks}
        defaultValue={[frameworks[0], frameworks[1]]}
        disabled
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values) => (
              <React.Fragment>
                {values.map((value: string) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput disabled />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxMultipleInvalid() {
  const anchor1 = useComboboxAnchor()
  const anchor2 = useComboboxAnchor()

  return (
    <Example title="다중 콤보박스 오류">
      <div className="flex flex-col gap-4">
        <Combobox
          multiple
          autoHighlight
          items={frameworks}
          defaultValue={[frameworks[0], frameworks[1]]}
        >
          <ComboboxChips ref={anchor1}>
            <ComboboxValue>
              {(values) => (
                <React.Fragment>
                  {values.map((value: string) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput aria-invalid="true" />
                </React.Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor1}>
            <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <Field data-invalid>
          <FieldLabel htmlFor="combobox-multiple-invalid">
            프레임워크
          </FieldLabel>
          <Combobox
            multiple
            autoHighlight
            items={frameworks}
            defaultValue={[frameworks[0], frameworks[1], frameworks[2]]}
          >
            <ComboboxChips ref={anchor2}>
              <ComboboxValue>
                {(values) => (
                  <React.Fragment>
                    {values.map((value: string) => (
                      <ComboboxChip key={value}>{value}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput
                      id="combobox-multiple-invalid"
                      aria-invalid
                    />
                  </React.Fragment>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor2}>
              <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>
            프레임워크를 하나 이상 선택하세요.
          </FieldDescription>
          <FieldError errors={[{ message: "필수 항목입니다." }]} />
        </Field>
      </div>
    </Example>
  )
}

function ComboboxMultipleNoRemove() {
  const anchor = useComboboxAnchor()

  return (
    <Example title="다중 콤보박스 (삭제 없음)">
      <Combobox
        multiple
        autoHighlight
        items={frameworks}
        defaultValue={[frameworks[0], frameworks[1]]}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(values) => (
              <React.Fragment>
                {values.map((value: string) => (
                  <ComboboxChip key={value} showRemove={false}>
                    {value}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxWithCustomItems() {
  return (
    <Example title="사용자 지정 항목 렌더링 포함">
      <Combobox
        items={countries.filter((country) => country.code !== "")}
        itemToStringValue={(country: (typeof countries)[number]) =>
          country.label
        }
      >
        <ComboboxInput placeholder="국가 검색..." />
        <ComboboxContent>
          <ComboboxEmpty>국가를 찾지 못했습니다.</ComboboxEmpty>
          <ComboboxList>
            {(country) => (
              <ComboboxItem key={country.code} value={country}>
                <Item size="xs" className="p-0">
                  <ItemContent>
                    <ItemTitle className="whitespace-nowrap">
                      {country.label}
                    </ItemTitle>
                    <ItemDescription>
                      {country.continent} ({country.code})
                    </ItemDescription>
                  </ItemContent>
                </Item>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Example>
  )
}

function ComboboxInDialog() {
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="대화상자 안의 콤보박스">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          대화상자 열기
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>프레임워크 선택</DialogTitle>
            <DialogDescription>
              아래 목록에서 원하는 프레임워크를 고르세요.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="framework-dialog" className="sr-only">
              프레임워크
            </FieldLabel>
            <Combobox items={frameworks}>
              <ComboboxInput
                id="framework-dialog"
                placeholder="프레임워크 선택"
              />
              <ComboboxContent>
                <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              취소
            </Button>
            <Button
              type="button"
              onClick={() => {
                toast("프레임워크를 선택했습니다.")
                setOpen(false)
              }}
            >
              확인
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}

const items = [
  {
    label: "프레임워크 선택",
    value: null,
  },
  {
    label: "리액트",
    value: "react",
  },
  {
    label: "뷰",
    value: "vue",
  },
  {
    label: "앵귤러",
    value: "angular",
  },
  {
    label: "스벨트",
    value: "svelte",
  },
  {
    label: "채움",
    value: "solid",
  },
  {
    label: "프리액트",
    value: "preact",
  },
  {
    label: "Next.js",
    value: "next.js",
  },
]

function ComboboxWithOtherInputs() {
  return (
    <Example title="다른 입력 포함">
      <Combobox items={frameworks}>
        <ComboboxInput placeholder="프레임워크 선택" className="w-52" />
        <ComboboxContent>
          <ComboboxEmpty>항목이 없습니다.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Select items={items}>
        <SelectTrigger className="w-52">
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
      <Button
        variant="outline"
        className="w-52 justify-between font-normal text-muted-foreground"
      >
        프레임워크 선택
        <ChevronDownIcon
        />
      </Button>
      <Input placeholder="프레임워크 선택" className="w-52" />
      <InputGroup className="w-52">
        <InputGroupInput placeholder="프레임워크 선택" />
        <InputGroupAddon align="inline-end">
          <ChevronDownIcon
          />
        </InputGroupAddon>
      </InputGroup>
    </Example>
  )
}

function ComboboxRtl() {
  const items = ["القاهرة", "دبي", "الرياض", "بيروت", "عمّان"]

  return (
    <Example title="من اليمين إلى اليسار" dir="rtl" lang="ar">
      <DirectionProvider direction="rtl">
        <Combobox items={items}>
          <ComboboxInput placeholder="اختر مدينة" />
          <ComboboxContent>
            <ComboboxEmpty>لا توجد عناصر.</ComboboxEmpty>
            <ComboboxList>
              {(item) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </DirectionProvider>
    </Example>
  )
}
