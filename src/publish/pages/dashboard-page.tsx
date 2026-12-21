import data from "@/publish/mocks/dashboard-data.json"
import { ChartAreaInteractive } from "@/publish/pages/chart-area-interactive"
import { DataTable, schema } from "@/publish/pages/data-table"
import { SectionCards } from "@/publish/pages/section-cards"
import { z } from "zod"

const rows = z.array(schema).parse(data)

export function DashboardPage() {
  return (
    <div
      id="dashboard"
      className="flex scroll-mt-4 flex-col gap-4 py-4 md:gap-6 md:py-6"
    >
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <DataTable data={rows} />
    </div>
  )
}
