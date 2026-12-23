import { Clock2Icon } from "lucide-react"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { TimePicker } from "@/components/ui/time-picker"

export default function TimePickerExample() {
  return (
    <ExampleWrapper>
      <TimePickerNative />
      <TimePickerClock />
      <TimePickerClockPeriod />
    </ExampleWrapper>
  )
}

function TimePickerNative() {
  return (
    <Example title="시간">
      <Field className="mx-auto w-72">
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
    </Example>
  )
}

function TimePickerClock() {
  return (
    <Example title="시계 원판">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-clock">시간</FieldLabel>
        <TimePicker id="date-picker-clock" defaultValue="10:30" />
      </Field>
    </Example>
  )
}

function TimePickerClockPeriod() {
  return (
    <Example title="시계 원판 (오전, 오후)">
      <Field className="mx-auto w-72">
        <FieldLabel htmlFor="date-picker-clock-period">시간</FieldLabel>
        <TimePicker
          id="date-picker-clock-period"
          hourCycle="12h"
          defaultValue="10:30"
        />
      </Field>
    </Example>
  )
}
