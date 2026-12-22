import * as React from "react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"

import { Example, ExampleWrapper } from "@/publish/catalog/example"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Countdown } from "@/components/ui/countdown"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

function formatKo(date: Date) {
  return format(date, "yyyy.MM.dd", { locale: ko })
}

export default function CountdownExample() {
  return (
    <ExampleWrapper>
      <CountdownRemaining />
    </ExampleWrapper>
  )
}

function CountdownRemaining() {
  const [date, setDate] = React.useState(() => new Date(2030, 5, 15))
  const [open, setOpen] = React.useState(false)

  return (
    <Example title="남은 기간">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="countdown-target">목표일</FieldLabel>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  id="countdown-target"
                  className="justify-start px-2.5 font-normal"
                />
              }
            >
              <CalendarIcon data-icon="inline-start" />
              {formatKo(date)}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                defaultMonth={date}
                startMonth={new Date(2000, 0)}
                endMonth={new Date(2100, 11)}
                onSelect={(next) => {
                  if (next) {
                    setDate(next)
                    setOpen(false)
                  }
                }}
                captionLayout="dropdown"
              />
            </PopoverContent>
          </Popover>
        </Field>
        <Countdown date={date} />
      </div>
    </Example>
  )
}
