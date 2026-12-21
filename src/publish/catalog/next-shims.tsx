import type { ImgHTMLAttributes } from "react"

import { cn } from "cn"

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string
  fill?: boolean
}

export function Image({
  src,
  alt = "",
  fill,
  width,
  height,
  className,
  ...props
}: ImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={cn(fill && "absolute inset-0 size-full", className)}
      {...props}
    />
  )
}

export function Link({
  href,
  ...props
}: React.ComponentProps<"a"> & { href: string }) {
  return <a href={href} {...props} />
}
