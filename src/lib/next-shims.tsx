// Stand-ins for next/image and next/link so shadcn examples that use them
// run in this Vite app. They render a plain <img> / <a>.
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react"

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  fill?: boolean
  priority?: boolean
}

export function Image({ fill, priority: _priority, style, ...props }: ImageProps) {
  const fillStyle = fill
    ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%", objectFit: "cover" as const }
    : undefined
  return <img {...props} style={{ ...fillStyle, ...style }} />
}

export function Link(props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...props} />
}
