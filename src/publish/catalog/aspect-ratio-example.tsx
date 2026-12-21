import { Image } from "@/publish/catalog/next-shims"

import {
  Example,
  ExampleWrapper,
} from "@/publish/catalog/example"
import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioExample() {
  return (
    <ExampleWrapper className="max-w-4xl 2xl:max-w-4xl">
      <AspectRatio16x9 />
      <AspectRatio21x9 />
      <AspectRatio1x1 />
      <AspectRatio9x16 />
    </ExampleWrapper>
  )
}

function AspectRatio16x9() {
  return (
    <Example title="16:9" className="items-center justify-center">
      <AspectRatio
        ratio={16 / 9}
        className="rounded-lg bg-muted style-luma:rounded-3xl"
      >
        <Image
          src="/aspect/aspect-16x9.jpg"
          alt="해안 도로"
          fill
          className="h-full w-full rounded-lg object-cover style-luma:rounded-3xl"
        />
      </AspectRatio>
    </Example>
  )
}

function AspectRatio1x1() {
  return (
    <Example title="1:1" className="items-start">
      <AspectRatio
        ratio={1 / 1}
        className="rounded-lg bg-muted style-luma:rounded-3xl"
      >
        <Image
          src="/aspect/aspect-1x1.jpg"
          alt="커피잔"
          fill
          className="h-full w-full rounded-lg object-cover style-luma:rounded-3xl"
        />
      </AspectRatio>
    </Example>
  )
}

function AspectRatio9x16() {
  return (
    <Example title="9:16" className="items-center justify-center">
      <AspectRatio
        ratio={9 / 16}
        className="rounded-lg bg-muted style-luma:rounded-3xl"
      >
        <Image
          src="/aspect/aspect-9x16.jpg"
          alt="도시 골목"
          fill
          className="h-full w-full rounded-lg object-cover style-luma:rounded-3xl"
        />
      </AspectRatio>
    </Example>
  )
}

function AspectRatio21x9() {
  return (
    <Example title="21:9" className="items-center justify-center">
      <AspectRatio
        ratio={21 / 9}
        className="rounded-lg bg-muted style-luma:rounded-3xl"
      >
        <Image
          src="/aspect/aspect-21x9.jpg"
          alt="산과 호수"
          fill
          className="h-full w-full rounded-lg object-cover object-center style-luma:rounded-3xl"
        />
      </AspectRatio>
    </Example>
  )
}
