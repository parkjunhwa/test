"use client"

import * as React from "react"
import { format, intervalToDuration, isBefore, startOfDay } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "cn"

/**
 * 카운트다운. 목표 날짜까지 남은 년·월·일을 보여 줍니다.
 *
 * - `date`: 목표 날짜. 필수입니다.
 * - `className`: 추가 스타일.
 */

type Remaining = {
  years: number
  months: number
  days: number
  status: "future" | "today" | "past"
}

function remainingUntil(target: Date, now: Date): Remaining {
  const goal = startOfDay(target)
  const today = startOfDay(now)
  const past = isBefore(goal, today)
  const duration = intervalToDuration({
    start: past ? goal : today,
    end: past ? today : goal,
  })
  const years = duration.years ?? 0
  const months = duration.months ?? 0
  const days = duration.days ?? 0
  const empty = years === 0 && months === 0 && days === 0

  return {
    years,
    months,
    days,
    status: past ? "past" : empty ? "today" : "future",
  }
}

function remainingPhrase(remaining: Remaining) {
  if (remaining.status === "today") {
    return "오늘입니다"
  }

  const parts = [
    remaining.years > 0 ? `${remaining.years}년` : null,
    remaining.months > 0 ? `${remaining.months}개월` : null,
    remaining.days > 0 ? `${remaining.days}일` : null,
  ].filter(Boolean)

  return remaining.status === "past"
    ? `${parts.join(" ")} 지났습니다`
    : `${parts.join(" ")} 남았습니다`
}

function Countdown({
  date,
  className,
  ...props
}: React.ComponentProps<"div"> & { date: Date }) {
  const [now, setNow] = React.useState(() => new Date())

  React.useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  const remaining = remainingUntil(date, now)
  const units = [
    { label: "년", value: remaining.years },
    { label: "월", value: remaining.months },
    { label: "일", value: remaining.days },
  ]

  return (
    <div
      data-slot="countdown"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <p className="text-sm text-muted-foreground">
        {format(date, "yyyy.MM.dd", { locale: ko })}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center gap-1 rounded-lg bg-muted px-3 py-4"
          >
            <span className="text-3xl font-semibold tabular-nums">
              {unit.value}
            </span>
            <span className="text-xs text-muted-foreground">{unit.label}</span>
          </div>
        ))}
      </div>
      <p className="text-sm" role="status">
        {remainingPhrase(remaining)}
      </p>
    </div>
  )
}

export { Countdown }
