import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react"

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>총 매출</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            ₩1,250,000
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon
              />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-5 break-keep text-muted-foreground">
            이번 달 상승세. 최근 6개월 방문자
            <TrendingUpIcon className="ml-1 inline-block size-4 align-[-0.2em]" />
          </p>
        </CardContent>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>신규 고객</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            1,234
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingDownIcon
              />
              -20%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-5 break-keep text-muted-foreground">
            이번 기간 20% 감소. 유입에 주의가 필요합니다
            <TrendingDownIcon className="ml-1 inline-block size-4 align-[-0.2em]" />
          </p>
        </CardContent>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>활성 계정</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            45,678
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon
              />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-5 break-keep text-muted-foreground">
            사용자 유지율이 높습니다. 참여가 목표를 넘었습니다
            <TrendingUpIcon className="ml-1 inline-block size-4 align-[-0.2em]" />
          </p>
        </CardContent>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>성장률</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            4.5%
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon
              />
              +4.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-5 break-keep text-muted-foreground">
            실적이 꾸준히 오르고 있습니다. 성장 전망을 충족합니다
            <TrendingUpIcon className="ml-1 inline-block size-4 align-[-0.2em]" />
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
