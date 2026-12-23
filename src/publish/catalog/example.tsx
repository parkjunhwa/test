import * as React from "react"
import { cn } from "cn"

function columnCount(width: number) {
  if (width >= 1400) return 6
  if (width >= 960) return 4
  if (width >= 700) return 3
  if (width >= 480) return 2
  return 1
}

function packMasonry(heights: number[], columnTotal: number, gap: number) {
  const buckets = Array.from({ length: columnTotal }, () => [] as number[])
  const colHeights = Array.from({ length: columnTotal }, () => 0)

  heights.forEach((height, index) => {
    let target = 0
    for (let column = 1; column < columnTotal; column++) {
      if (colHeights[column] < colHeights[target]) {
        target = column
      }
    }
    if (buckets[target].length > 0) {
      colHeights[target] += gap
    }
    buckets[target].push(index)
    colHeights[target] += height
  })

  return buckets
}

function sameBuckets(a: number[][], b: number[][]) {
  return JSON.stringify(a) === JSON.stringify(b)
}

function ExampleWrapper({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)
  const itemRefs = React.useRef<Array<HTMLDivElement | null>>([])
  const [columns, setColumns] = React.useState(1)
  const [packed, setPacked] = React.useState<number[][]>([])
  const items = React.Children.toArray(children)
  const columnTotal = Math.min(columns, Math.max(items.length, 1))

  const fallback = Array.from({ length: columnTotal }, () => [] as number[])
  items.forEach((_, index) => {
    fallback[index % columnTotal].push(index)
  })
  const buckets = packed.length === columnTotal ? packed : fallback

  const pack = React.useCallback(() => {
    const heights = items.map(
      (_, index) => itemRefs.current[index]?.getBoundingClientRect().height ?? 0
    )
    if (items.length > 0 && heights.some((height) => height === 0)) {
      return
    }
    const next = packMasonry(heights, columnTotal, 16)
    setPacked((current) => (sameBuckets(current, next) ? current : next))
  }, [columnTotal, items.length])

  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const updateColumns = () => {
      const next = columnCount(node.clientWidth)
      setColumns((current) => (current === next ? current : next))
    }

    updateColumns()
    const observer = new ResizeObserver(() => {
      updateColumns()
      pack()
    })
    observer.observe(node)
    itemRefs.current.forEach((item) => {
      if (item) observer.observe(item)
    })
    pack()
    return () => observer.disconnect()
  }, [pack, packed, columnTotal, items.length])

  return (
    <div className="w-full bg-muted dark:bg-background">
      <div
        ref={ref}
        data-slot="example-wrapper"
        className={cn(
          "flex w-full min-w-0 items-start gap-4 p-4 sm:p-6",
          className,
          "max-w-none 2xl:max-w-none"
        )}
        {...props}
      >
        {buckets.map((bucket, index) => (
          <div
            key={index}
            className="flex min-w-0 flex-1 flex-col gap-4"
          >
            {bucket.map((itemIndex) => (
              <div
                key={itemIndex}
                ref={(node) => {
                  itemRefs.current[itemIndex] = node
                }}
              >
                {items[itemIndex]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Example({
  title,
  children,
  className,
  containerClassName,
  ...props
}: React.ComponentProps<"div"> & {
  title?: string
  containerClassName?: string
}) {
  return (
    <div
      data-slot="example"
      className={cn("flex w-full min-w-0 flex-col", containerClassName)}
      {...props}
    >
      <div
        data-slot="example-content"
        className={cn(
          "flex min-w-0 flex-col items-start gap-3 overflow-x-auto rounded-xl bg-card p-3 text-foreground ring-1 ring-foreground/10 sm:p-4 style-lyra:rounded-none style-sera:rounded-none *:[div:not([class*='w-'])]:w-full",
          className
        )}
      >
        {title && (
          <h4 className="text-base font-semibold tracking-tight text-foreground">
            {title}
          </h4>
        )}
        {children}
      </div>
    </div>
  )
}

export { ExampleWrapper, Example }
