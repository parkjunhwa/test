"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
} from "recharts"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { TrendingUpIcon } from "lucide-react"

const areaChartData = [
  { month: "1월", desktop: 186 },
  { month: "2월", desktop: 305 },
  { month: "3월", desktop: 237 },
  { month: "4월", desktop: 73 },
  { month: "5월", desktop: 209 },
  { month: "6월", desktop: 214 },
]

const areaChartConfig = {
  desktop: {
    label: "데스크톱",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export default function ChartExample() {
  return (
    <ExampleWrapper>
      <ChartAreaExample />
      <ChartBarExample />
      <ChartLineExample />
      <ChartPieExample />
      <ChartRadialExample />
      <ChartRadarExample />
    </ExampleWrapper>
  )
}

function ChartAreaExample() {
  return (
    <Example title="영역 차트">
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm text-muted-foreground">최근 6개월 방문자 합계</p>
        <ChartContainer config={areaChartConfig}>
          <AreaChart
            accessibilityLayer
            data={areaChartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="var(--color-desktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
            />
          </AreaChart>
        </ChartContainer>
        <div className="flex w-full items-start gap-2">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              이번 달 5.2% 상승
              <TrendingUpIcon className="size-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              2024.01.01 - 2024.06.30
            </div>
          </div>
        </div>
      </div>
    </Example>
  )
}

const barChartData = [
  { month: "1월", desktop: 186, mobile: 80 },
  { month: "2월", desktop: 305, mobile: 200 },
  { month: "3월", desktop: 237, mobile: 120 },
  { month: "4월", desktop: 73, mobile: 190 },
  { month: "5월", desktop: 209, mobile: 130 },
  { month: "6월", desktop: 214, mobile: 140 },
]

const barChartConfig = {
  desktop: {
    label: "데스크톱",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "모바일",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

function ChartBarExample() {
  return (
    <Example title="막대 차트">
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm text-muted-foreground">2024.01.01 - 2024.06.30</p>
        <ChartContainer config={barChartConfig}>
          <BarChart accessibilityLayer data={barChartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
        <div className="flex flex-col items-start gap-2">
          <div className="flex gap-2 leading-none font-medium">
            이번 달 5.2% 상승
            <TrendingUpIcon className="size-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            최근 6개월 방문자 합계
          </div>
        </div>
      </div>
    </Example>
  )
}

const lineChartData = [
  { month: "1월", desktop: 186, mobile: 80 },
  { month: "2월", desktop: 305, mobile: 200 },
  { month: "3월", desktop: 237, mobile: 120 },
  { month: "4월", desktop: 73, mobile: 190 },
  { month: "5월", desktop: 209, mobile: 130 },
  { month: "6월", desktop: 214, mobile: 140 },
]

const lineChartConfig = {
  desktop: {
    label: "데스크톱",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "모바일",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

function ChartLineExample() {
  return (
    <Example title="선 차트">
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm text-muted-foreground">2024.01.01 - 2024.06.30</p>
        <ChartContainer config={lineChartConfig}>
          <LineChart
            accessibilityLayer
            data={lineChartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="desktop"
              type="monotone"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="mobile"
              type="monotone"
              stroke="var(--color-mobile)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
        <div className="flex w-full items-start gap-2">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 leading-none font-medium">
              이번 달 5.2% 상승
              <TrendingUpIcon className="size-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              최근 6개월 방문자 합계
            </div>
          </div>
        </div>
      </div>
    </Example>
  )
}

const pieChartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 287, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 190, fill: "var(--color-other)" },
]

const pieChartConfig = {
  visitors: {
    label: "방문자",
  },
  chrome: {
    label: "크롬",
    color: "var(--chart-1)",
  },
  safari: {
    label: "사파리",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "파이어폭스",
    color: "var(--chart-3)",
  },
  edge: {
    label: "엣지",
    color: "var(--chart-4)",
  },
  other: {
    label: "기타",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

function ChartPieExample() {
  const totalVisitors = React.useMemo(() => {
    return pieChartData.reduce((acc, curr) => acc + curr.visitors, 0)
  }, [])

  return (
    <Example title="원형 차트">
      <div className="flex w-full flex-col items-center gap-3">
        <p className="w-full text-sm text-muted-foreground">
          2024.01.01 - 2024.06.30
        </p>
        <ChartContainer
          config={pieChartConfig}
          className="mx-auto aspect-square w-full max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={pieChartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalVisitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          방문자
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 leading-none font-medium">
            이번 달 5.2% 상승
            <TrendingUpIcon className="size-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            최근 6개월 방문자 합계
          </div>
        </div>
      </div>
    </Example>
  )
}

const radarChartData = [
  { month: "1월", desktop: 186, mobile: 80 },
  { month: "2월", desktop: 305, mobile: 200 },
  { month: "3월", desktop: 237, mobile: 120 },
  { month: "4월", desktop: 73, mobile: 190 },
  { month: "5월", desktop: 209, mobile: 130 },
  { month: "6월", desktop: 214, mobile: 140 },
]

const radarChartConfig = {
  desktop: {
    label: "데스크톱",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "모바일",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

function ChartRadarExample() {
  return (
    <Example title="방사형 차트">
      <div className="flex w-full flex-col items-center gap-3">
        <p className="w-full text-sm text-muted-foreground">
          최근 6개월 방문자 합계
        </p>
        <ChartContainer
          config={radarChartConfig}
          className="mx-auto aspect-square w-full max-h-[250px]"
        >
          <RadarChart data={radarChartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <PolarAngleAxis dataKey="month" />
            <PolarGrid />
            <Radar
              dataKey="desktop"
              fill="var(--color-desktop)"
              fillOpacity={0.6}
            />
            <Radar dataKey="mobile" fill="var(--color-mobile)" />
          </RadarChart>
        </ChartContainer>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 leading-none font-medium">
            이번 달 5.2% 상승
            <TrendingUpIcon className="size-4" />
          </div>
          <div className="flex items-center gap-2 leading-none text-muted-foreground">
            2024.01.01 - 2024.06.30
          </div>
        </div>
      </div>
    </Example>
  )
}

const radialChartData = [
  { browser: "safari", visitors: 1260, fill: "var(--color-safari)" },
]

const radialChartConfig = {
  visitors: {
    label: "방문자",
  },
  safari: {
    label: "사파리",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

function ChartRadialExample() {
  return (
    <Example title="원형 진행 차트">
      <div className="flex w-full flex-col items-center gap-3">
        <p className="w-full text-sm text-muted-foreground">
          2024.01.01 - 2024.06.30
        </p>
        <ChartContainer
          config={radialChartConfig}
          className="mx-auto aspect-square w-full max-h-[210px]"
        >
          <RadialBarChart
            data={radialChartData}
            endAngle={100}
            innerRadius={64}
            outerRadius={94}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-muted last:fill-background"
              polarRadius={[86, 74]}
            />
            <RadialBar dataKey="visitors" background />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-4xl font-bold"
                        >
                          {radialChartData[0].visitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          방문자
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 leading-none font-medium">
            이번 달 5.2% 상승
            <TrendingUpIcon className="size-4" />
          </div>
          <div className="leading-none text-muted-foreground">
            최근 6개월 방문자 합계
          </div>
        </div>
      </div>
    </Example>
  )
}
