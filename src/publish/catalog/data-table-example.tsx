import data from "@/publish/mocks/dashboard-data.json"
import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { DataTable, schema } from "@/publish/pages/data-table"
import { z } from "zod"

const rows = z.array(schema).parse(data)

export default function DataTableExample() {
  return (
    <ExampleWrapper>
      <Example title="항목·목표 정렬, 필터, 선택, 페이지">
        <DataTable data={rows} />
      </Example>
    </ExampleWrapper>
  )
}
