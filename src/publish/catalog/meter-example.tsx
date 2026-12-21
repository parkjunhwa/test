import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/meter"

export default function MeterExample() {
  return (
    <ExampleWrapper>
      <MeterBasic />
      <MeterStorage />
      <MeterBattery />
      <MeterBudget />
      <MeterCustomRange />
      <MeterFormatted />
      <MeterStacked />
      <MeterThreshold />
    </ExampleWrapper>
  )
}

function MeterBasic() {
  return (
    <Example title="기본">
      <Meter value={24}>
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>사용량</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterStorage() {
  return (
    <Example title="저장 공간">
      <Meter value={72} max={100}>
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>디스크</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterBattery() {
  return (
    <Example title="배터리">
      <Meter value={18}>
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>배터리</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator className="bg-destructive" />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterBudget() {
  return (
    <Example title="예산">
      <Meter
        value={1280000}
        min={0}
        max={2000000}
        locale="ko-KR"
        format={{ style: "currency", currency: "KRW", maximumFractionDigits: 0 }}
      >
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>이번 달 사용</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator className="bg-amber-500" />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterCustomRange() {
  return (
    <Example title="사용자 범위">
      <Meter value={36.5} min={35} max={40}>
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>온도</MeterLabel>
          <MeterValue>{(formatted) => `${formatted}℃`}</MeterValue>
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterFormatted() {
  return (
    <Example title="백분율">
      <Meter
        value={0.63}
        min={0}
        max={1}
        format={{ style: "percent", maximumFractionDigits: 0 }}
      >
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>완료율</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </Example>
  )
}

function MeterStacked() {
  return (
    <Example title="여러 항목">
      <div className="flex w-full flex-col gap-4">
        <Meter value={42}>
          <div className="flex items-center justify-between gap-3">
            <MeterLabel>프로세서</MeterLabel>
            <MeterValue />
          </div>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
        <Meter value={67}>
          <div className="flex items-center justify-between gap-3">
            <MeterLabel>메모리</MeterLabel>
            <MeterValue />
          </div>
          <MeterTrack>
            <MeterIndicator className="bg-sky-500" />
          </MeterTrack>
        </Meter>
        <Meter value={88}>
          <div className="flex items-center justify-between gap-3">
            <MeterLabel>네트워크</MeterLabel>
            <MeterValue />
          </div>
          <MeterTrack>
            <MeterIndicator className="bg-emerald-500" />
          </MeterTrack>
        </Meter>
      </div>
    </Example>
  )
}

function MeterThreshold() {
  const value = 91

  return (
    <Example title="임계값">
      <Meter value={value}>
        <div className="flex items-center justify-between gap-3">
          <MeterLabel>용량</MeterLabel>
          <MeterValue />
        </div>
        <MeterTrack>
          <MeterIndicator className={value > 90 ? "bg-destructive" : "bg-primary"} />
        </MeterTrack>
      </Meter>
    </Example>
  )
}
