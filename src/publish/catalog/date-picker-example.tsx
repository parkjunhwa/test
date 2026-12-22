import * as React from "react"
import { addDays, format } from "date-fns"
import { ko } from "date-fns/locale"
import { type DateRange } from "react-day-picker"
import { CalendarIcon, ChevronDownIcon, Clock2Icon } from "lucide-react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function formatKo(date: Date) {
  return format(date, "yyyy.MM.dd", { locale: ko })
}

export default function DatePickerExample() {
  return (
    <ExampleWrapper>
      <DatePickerBasic />
      <DatePickerRange />
      <DatePickerBirth />
      <DatePickerInput />
      <DatePickerTime />
    </ExampleWrapper>
  )
}

function DatePickerBasic() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Example title="기본">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-basic">날짜</FieldLabel>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-basic"
                className="justify-start px-2.5 font-normal"
              />
            }
          >
            <CalendarIcon data-icon="inline-start" />
            {date ? formatKo(date) : <span>날짜 선택</span>}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar mode="single" selected={date} onSelect={setDate} />
          </PopoverContent>
        </Popover>
      </Field>
    </Example>
  )
}

function DatePickerRange() {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 20),
    to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
  })

  return (
    <Example title="기간">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-range-page">기간</FieldLabel>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-range-page"
                className="justify-start px-2.5 font-normal"
              />
            }
          >
            <CalendarIcon data-icon="inline-start" />
            {date?.from ? (
              date.to ? (
                <>
                  {formatKo(date.from)} - {formatKo(date.to)}
                </>
              ) : (
                formatKo(date.from)
              )
            ) : (
              <span>날짜 선택</span>
            )}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </Field>
    </Example>
  )
}

function DatePickerBirth() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Example title="생년월일">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-birth">생년월일</FieldLabel>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date-picker-birth"
                className="justify-start px-2.5 font-normal"
              />
            }
          >
            {date ? formatKo(date) : <span>날짜 선택</span>}
            <ChevronDownIcon data-icon="inline-start" className="ml-auto" />
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              captionLayout="dropdown"
            />
          </PopoverContent>
        </Popover>
      </Field>
    </Example>
  )
}

function DatePickerInput() {
  const [date, setDate] = React.useState<Date>()
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="입력">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-input">구독일</FieldLabel>
        <div className="flex gap-2">
          <Input
            id="date-picker-input"
            value={date ? formatKo(date) : ""}
            placeholder="날짜 선택"
            readOnly
          />
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="달력 열기"
                />
              }
            >
              <CalendarIcon />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(next) => {
                  setDate(next)
                  setOpen(false)
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </Field>
    </Example>
  )
}

function DatePickerTime() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Example title="시간">
      <FieldGroup className="mx-auto w-72">
        <Field>
          <FieldLabel htmlFor="date-picker-time-date">날짜</FieldLabel>
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  id="date-picker-time-date"
                  className="justify-start px-2.5 font-normal"
                />
              }
            >
              <CalendarIcon data-icon="inline-start" />
              {date ? formatKo(date) : <span>날짜 선택</span>}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={date} onSelect={setDate} />
            </PopoverContent>
          </Popover>
        </Field>
        <Field>
          <FieldLabel htmlFor="date-picker-time">시간</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="date-picker-time"
              type="time"
              step="1"
              defaultValue="10:30:00"
              className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
            />
            <InputGroupAddon>
              <Clock2Icon className="text-muted-foreground" />
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>
    </Example>
  )
}
