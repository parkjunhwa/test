import * as React from "react"
import { Clock2Icon } from "lucide-react"
import { TimepickerUI } from "timepicker-ui"
import "timepicker-ui/main.css"

import { cn } from "cn"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

/**
 * 시간 선택. 시계 원판에서 시와 분을 고릅니다.
 *
 * - `id`: Label의 `htmlFor`와 연결합니다.
 * - `hourCycle`: `24h`이면 24시간 원판, `12h`이면 오전·오후와 12시간 원판입니다. 기본값 `24h`.
 * - `value` / `defaultValue`: `HH:mm` 형식의 24시간 값입니다.
 * - `onValueChange`: 확인하거나 입력 값이 바뀔 때 호출됩니다. 항상 `HH:mm`입니다.
 * - `disabled`: 입력과 시계 열기를 막습니다.
 * - `placeholder`: 안내 문구. 기본값 `시간 선택`.
 * - `className`: 추가 스타일.
 */

type HourCycle = "12h" | "24h"

function pad(value?: string | number) {
  return String(value ?? "00").padStart(2, "0")
}

function format24(hour?: string | number, minutes?: string | number) {
  return `${pad(hour)}:${pad(minutes)}`
}

function to12Hour(hour24: number) {
  const hour = hour24 % 12
  return hour === 0 ? 12 : hour
}

function periodOf(hour24: number) {
  return hour24 < 12 ? "오전" : "오후"
}

function toDisplay(value: string, hourCycle: HourCycle) {
  const parsed = parseTimeValue(value)
  if (!parsed) {
    return value
  }
  if (hourCycle === "24h") {
    return parsed
  }
  const [hour, minutes] = parsed.split(":").map(Number)
  return `${periodOf(hour)} ${pad(to12Hour(hour))}:${pad(minutes)}`
}

function toPickerValue(value: string, hourCycle: HourCycle) {
  const parsed = parseTimeValue(value)
  if (!parsed) {
    return value
  }
  if (hourCycle === "24h") {
    return parsed
  }
  const [hour, minutes] = parsed.split(":").map(Number)
  return `${pad(to12Hour(hour))}:${pad(minutes)} ${hour < 12 ? "AM" : "PM"}`
}

function from12Hour(
  hour: string | undefined,
  minutes: string | undefined,
  period?: string
) {
  let next = Number(hour ?? "0")
  const token = (period ?? "").toUpperCase()
  if ((token === "PM" || period === "오후") && next < 12) {
    next += 12
  }
  if ((token === "AM" || period === "오전") && next === 12) {
    next = 0
  }
  return format24(next, minutes)
}

function parseTimeValue(raw: string) {
  const text = raw.trim()
  const match24 = text.match(/^(\d{1,2}):(\d{2})$/)
  if (match24) {
    const hour = Number(match24[1])
    const minutes = Number(match24[2])
    if (hour <= 23 && minutes <= 59) {
      return format24(hour, minutes)
    }
  }

  const matchPeriodFirst = text.match(
    /^(오전|오후|AM|PM)\s*(\d{1,2}):(\d{2})$/i
  )
  const matchPeriodLast = text.match(
    /^(\d{1,2}):(\d{2})\s*(오전|오후|AM|PM)$/i
  )
  const period = matchPeriodFirst?.[1] ?? matchPeriodLast?.[3]
  const hour = matchPeriodFirst?.[2] ?? matchPeriodLast?.[1]
  const minutes = matchPeriodFirst?.[3] ?? matchPeriodLast?.[2]
  if (!period || hour === undefined || minutes === undefined) {
    return null
  }
  const hourNumber = Number(hour)
  const minuteNumber = Number(minutes)
  if (hourNumber < 1 || hourNumber > 12 || minuteNumber > 59) {
    return null
  }
  return from12Hour(hour, minutes, period)
}

function TimePicker({
  id,
  hourCycle = "24h",
  value,
  defaultValue = "10:30",
  onValueChange,
  disabled,
  placeholder = "시간 선택",
  className,
}: {
  id?: string
  hourCycle?: HourCycle
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  placeholder?: string
  className?: string
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const visibleInputRef = React.useRef<HTMLInputElement>(null)
  const pickerInputRef = React.useRef<HTMLInputElement>(null)
  const pickerRef = React.useRef<TimepickerUI | null>(null)
  const onValueChangeRef = React.useRef(onValueChange)
  const hourCycleRef = React.useRef(hourCycle)
  const isControlled = value !== undefined
  const [uncontrolled, setUncontrolled] = React.useState(
    parseTimeValue(defaultValue) ?? defaultValue
  )
  const current = isControlled
    ? (parseTimeValue(value) ?? value)
    : uncontrolled

  const currentRef = React.useRef(current)
  onValueChangeRef.current = onValueChange
  hourCycleRef.current = hourCycle
  currentRef.current = current

  const writePickerValue = React.useCallback((next: string) => {
    const pickerValue = toPickerValue(next, hourCycleRef.current)
    if (pickerRef.current) {
      pickerRef.current.setValue(pickerValue, true)
      return
    }
    if (pickerInputRef.current) {
      pickerInputRef.current.value = pickerValue
    }
  }, [])

  const writeDisplay = React.useCallback((next: string) => {
    const input = visibleInputRef.current
    if (!input) {
      return
    }
    input.value = toDisplay(next, hourCycleRef.current)
  }, [])

  const commit = React.useCallback(
    (next: string) => {
      if (!isControlled) {
        setUncontrolled(next)
      }
      writeDisplay(next)
      onValueChangeRef.current?.(next)
    },
    [isControlled, writeDisplay]
  )

  const openPicker = React.useCallback(() => {
    if (disabled || !currentRef.current) {
      if (!disabled) {
        pickerRef.current?.open()
      }
      return
    }
    writePickerValue(currentRef.current)
    pickerRef.current?.open()
  }, [disabled, writePickerValue])

  React.useEffect(() => {
    const input = pickerInputRef.current
    if (!input) {
      return
    }

    const picker = new TimepickerUI(input, {
      clock: {
        type: hourCycle,
        autoSwitchToMinutes: true,
      },
      ui: {
        theme: "basic",
        cssClass: "app-time-picker",
        editable: false,
        viewSwitch: true,
      },
      labels: {
        ok: "확인",
        cancel: "취소",
        am: "오전",
        pm: "오후",
        period: "오전 오후",
        clockTitle: "시간 선택",
        keyboardTitle: "시간 입력",
        hour: "시",
        minute: "분",
        clock: "시계",
        timeFields: "시간",
        valueText: "{value}",
        switchToKeyboard: "키보드로 입력",
        switchToClock: "시계로 선택",
      },
      callbacks: {
        onShow: () => {
          if (currentRef.current) {
            writePickerValue(currentRef.current)
          }
        },
        onConfirm: (data) => {
          const next =
            hourCycleRef.current === "12h"
              ? from12Hour(data.hour, data.minutes, data.type)
              : format24(data.hour, data.minutes)
          commit(next)
          queueMicrotask(() => writeDisplay(next))
        },
        onCancel: () => {
          if (currentRef.current) {
            writeDisplay(currentRef.current)
          }
        },
      },
    })

    picker.create()
    if (current) {
      picker.setValue(toPickerValue(current, hourCycle), true)
      writeDisplay(current)
    }
    pickerRef.current = picker

    return () => {
      picker.destroy({ keepInputValue: true })
      pickerRef.current = null
    }
  }, [hourCycle])

  React.useEffect(() => {
    if (!pickerRef.current || !current) {
      return
    }
    pickerRef.current.setValue(toPickerValue(current, hourCycle), true)
    writeDisplay(current)
  }, [current, hourCycle, writeDisplay, writePickerValue])

  return (
    <div
      ref={rootRef}
      data-slot="time-picker"
      data-hour-cycle={hourCycle}
      className={cn("relative tp-ui", className)}
    >
      <input
        ref={pickerInputRef}
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        defaultValue={toPickerValue(
          parseTimeValue(defaultValue) ?? defaultValue,
          hourCycle
        )}
        className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
      />
      <InputGroup className="[&_input]:pl-1.5">
        <InputGroupAddon
          aria-label="시계 열기"
          className="cursor-pointer"
          onClick={() => {
            openPicker()
          }}
        >
          <Clock2Icon className="text-muted-foreground" />
        </InputGroupAddon>
        <InputGroupInput
          ref={visibleInputRef}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          defaultValue={
            isControlled
              ? undefined
              : toDisplay(parseTimeValue(defaultValue) ?? defaultValue, hourCycle)
          }
          value={
            isControlled
              ? toDisplay(parseTimeValue(value) ?? value, hourCycle)
              : undefined
          }
          disabled={disabled}
          onClick={() => {
            openPicker()
          }}
          onBlur={(event) => {
            const next = parseTimeValue(event.currentTarget.value)
            if (next) {
              commit(next)
              writePickerValue(next)
              return
            }
            writeDisplay(current)
          }}
        />
      </InputGroup>
    </div>
  )
}

export { TimePicker }
export type { HourCycle }
