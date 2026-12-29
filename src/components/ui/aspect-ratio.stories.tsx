import type { Meta, StoryObj } from "@storybook/react-vite"
import { Image as Image } from "@/lib/next-shims"
import { AspectRatio } from "@/components/ui/aspect-ratio"

// ---- example 1 ----
function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} className="w-full max-w-sm rounded-lg bg-muted">
      <Image
        src="https://avatar.vercel.sh/shadcn1"
        alt="Photo"
        fill
        className="rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  )
}

// ---- example 2 ----
function AspectRatioSquare() {
  return (
    <AspectRatio
      ratio={1 / 1}
      className="w-full max-w-[12rem] rounded-lg bg-muted"
    >
      <Image
        src="https://avatar.vercel.sh/shadcn1"
        alt="Photo"
        fill
        className="rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  )
}

// ---- example 3 ----
function AspectRatioPortrait() {
  return (
    <AspectRatio
      ratio={9 / 16}
      className="w-full max-w-[10rem] rounded-lg bg-muted"
    >
      <Image
        src="https://avatar.vercel.sh/shadcn1"
        alt="Photo"
        fill
        className="rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  )
}

const meta = {
  title: "Components/AspectRatio",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const AspectRatioDemoStory: Story = {
  name: "Demo",
  render: () => <AspectRatioDemo />,
}

export const AspectRatioSquareStory: Story = {
  name: "Square",
  render: () => <AspectRatioSquare />,
}

export const AspectRatioPortraitStory: Story = {
  name: "Portrait",
  render: () => <AspectRatioPortrait />,
}
