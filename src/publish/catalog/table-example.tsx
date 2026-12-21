"use client"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MoreHorizontalIcon } from "lucide-react"

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "결제됨",
    totalAmount: "₩250,000",
    paymentMethod: "신용카드",
  },
  {
    invoice: "INV002",
    paymentStatus: "대기",
    totalAmount: "₩150,000",
    paymentMethod: "페이팔",
  },
  {
    invoice: "INV003",
    paymentStatus: "미결제",
    totalAmount: "₩350,000",
    paymentMethod: "계좌 이체",
  },
  {
    invoice: "INV004",
    paymentStatus: "결제됨",
    totalAmount: "₩450,000",
    paymentMethod: "신용카드",
  },
  {
    invoice: "INV005",
    paymentStatus: "결제됨",
    totalAmount: "₩550,000",
    paymentMethod: "페이팔",
  },
  {
    invoice: "INV006",
    paymentStatus: "대기",
    totalAmount: "₩200,000",
    paymentMethod: "계좌 이체",
  },
  {
    invoice: "INV007",
    paymentStatus: "미결제",
    totalAmount: "₩300,000",
    paymentMethod: "신용카드",
  },
]

export default function TableExample() {
  return (
    <ExampleWrapper>
      <TableBasic />
      <TableWithFooter />
      <TableSimple />
      <TableWithBadges />
      <TableWithActions />
      <TableWithSelect />
      <TableWithInput />
    </ExampleWrapper>
  )
}

function TableBasic() {
  return (
    <Example title="기본">
      <Table>
        <TableCaption>최근 청구서 목록입니다.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">청구서</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>방법</TableHead>
            <TableHead className="text-right">금액</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 3).map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell className="text-right">
                {invoice.totalAmount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Example>
  )
}

function TableWithFooter() {
  return (
    <Example title="바닥글 포함">
      <Table>
        <TableCaption>최근 청구서 목록입니다.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">청구서</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>방법</TableHead>
            <TableHead className="text-right">금액</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 3).map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell className="text-right">
                {invoice.totalAmount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>합계</TableCell>
            <TableCell className="text-right">₩2,500,000</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Example>
  )
}

function TableSimple() {
  return (
    <Example title="간단히">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>이름</TableHead>
            <TableHead>이메일</TableHead>
            <TableHead className="text-right">역할</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">김서연</TableCell>
            <TableCell>sarah.chen@acme.com</TableCell>
            <TableCell className="text-right">관리자</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">박서준</TableCell>
            <TableCell>marcus.rodriguez@acme.com</TableCell>
            <TableCell className="text-right">사용자</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">이하은</TableCell>
            <TableCell>emily.watson@acme.com</TableCell>
            <TableCell className="text-right">사용자</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Example>
  )
}

function TableWithBadges() {
  return (
    <Example title="배지 포함">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>작업</TableHead>
            <TableHead>상태</TableHead>
            <TableHead className="text-right">우선순위</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">홈 화면 디자인</TableCell>
            <TableCell>
              <span className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-400">
                완료됨
              </span>
            </TableCell>
            <TableCell className="text-right">
              <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                높음
              </span>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">API 구현</TableCell>
            <TableCell>
              <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-2 py-1 text-xs font-medium text-yellow-700 dark:text-yellow-400">
                진행 중
              </span>
            </TableCell>
            <TableCell className="text-right">
              <span className="inline-flex items-center rounded-full bg-gray-500/10 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-400">
                보통
              </span>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">테스트 작성</TableCell>
            <TableCell>
              <span className="inline-flex items-center rounded-full bg-gray-500/10 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-400">
                대기
              </span>
            </TableCell>
            <TableCell className="text-right">
              <span className="inline-flex items-center rounded-full bg-gray-500/10 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-400">
                낮음
              </span>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Example>
  )
}

function TableWithActions() {
  return (
    <Example title="작업 포함">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품</TableHead>
            <TableHead>가격</TableHead>
            <TableHead className="text-right">작업</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">무선 마우스</TableCell>
            <TableCell>₩29,900</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" className="size-8" />
                  }
                >
                  <MoreHorizontalIcon
                  />
                  <span className="sr-only">메뉴 열기</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>편집</DropdownMenuItem>
                  <DropdownMenuItem>복제</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    삭제
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">기계식 키보드</TableCell>
            <TableCell>₩129,900</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" className="size-8" />
                  }
                >
                  <MoreHorizontalIcon
                  />
                  <span className="sr-only">메뉴 열기</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>편집</DropdownMenuItem>
                  <DropdownMenuItem>복제</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    삭제
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">USB-C 허브</TableCell>
            <TableCell>₩49,900</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" className="size-8" />
                  }
                >
                  <MoreHorizontalIcon
                  />
                  <span className="sr-only">메뉴 열기</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>편집</DropdownMenuItem>
                  <DropdownMenuItem>복제</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    삭제
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Example>
  )
}

const people = [
  { value: "sarah", label: "김서연" },
  { value: "marcus", label: "박서준" },
  { value: "emily", label: "이하은" },
  { value: "david", label: "김민수" },
]

const tasks = [
  {
    task: "홈 화면 디자인",
    assignee: "sarah",
    status: "진행 중",
  },
  {
    task: "API 구현",
    assignee: "marcus",
    status: "대기",
  },
  {
    task: "테스트 작성",
    assignee: "emily",
    status: "시작 전",
  },
]

function TableWithSelect() {
  return (
    <Example title="선택 포함">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>작업</TableHead>
            <TableHead>담당자</TableHead>
            <TableHead>상태</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((item) => (
            <TableRow key={item.task}>
              <TableCell className="font-medium">{item.task}</TableCell>
              <TableCell>
                <Select
                  items={people}
                  defaultValue={people.find(
                    (person) => person.value === item.assignee
                  )}
                  itemToStringValue={(item) => {
                    return item.value
                  }}
                >
                  <SelectTrigger className="w-40" size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {people.map((person) => (
                        <SelectItem key={person.value} value={person}>
                          {person.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Example>
  )
}

function TableWithInput() {
  return (
    <Example title="입력 포함">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품</TableHead>
            <TableHead>수량</TableHead>
            <TableHead>가격</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">무선 마우스</TableCell>
            <TableCell>
              <Input
                type="number"
                defaultValue="1"
                className="h-8 w-20"
                min="0"
              />
            </TableCell>
            <TableCell>₩29,900</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">기계식 키보드</TableCell>
            <TableCell>
              <Input
                type="number"
                defaultValue="2"
                className="h-8 w-20"
                min="0"
              />
            </TableCell>
            <TableCell>₩129,900</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">USB-C 허브</TableCell>
            <TableCell>
              <Input
                type="number"
                defaultValue="1"
                className="h-8 w-20"
                min="0"
              />
            </TableCell>
            <TableCell>₩49,900</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Example>
  )
}
