import * as React from "react"
import { cn } from "cn"

function columnCount(width: number) {
  if (width >= 1400) return 6
  if (width >= 960) return 4
  if (width >= 700) return 3
  if (width >= 480) return 2
  return 1
}

function ExampleWrapper({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [columns, setColumns] = React.useState(1)
  const items = React.Children.toArray(children)
  const columnTotal = Math.min(columns, Math.max(items.length, 1))
  const buckets = Array.from({ length: columnTotal }, () => [] as React.ReactNode[])

  items.forEach((item, index) => {
    buckets[index % columnTotal].push(item)
  })

  React.useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const update = () => {
      const next = columnCount(node.clientWidth)
      setColumns((current) => (current === next ? current : next))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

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
            {bucket}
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
