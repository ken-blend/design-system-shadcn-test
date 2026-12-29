import type { Meta, StoryObj } from "@storybook/react-vite"
import { BookmarkIcon, BoldIcon, ItalicIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

// ---- example 1 ----
function ToggleDemo() {
  return (
    <Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
      <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
      Bookmark
    </Toggle>
  )
}

// ---- example 2 ----
function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label="Toggle italic">
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle bold">
        <BoldIcon />
        Bold
      </Toggle>
    </div>
  )
}

// ---- example 3 ----
function ToggleText() {
  return (
    <Toggle aria-label="Toggle italic">
      <ItalicIcon />
      Italic
    </Toggle>
  )
}

// ---- example 4 ----
function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label="Toggle small" size="sm">
        Small
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle default" size="default">
        Default
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle large" size="lg">
        Large
      </Toggle>
    </div>
  )
}

// ---- example 5 ----
function ToggleDisabled() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Toggle disabled" disabled>
        Disabled
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle disabled outline" disabled>
        Disabled
      </Toggle>
    </div>
  )
}

const meta = {
  title: "Components/Toggle",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ToggleDemoStory: Story = {
  name: "Demo",
  render: () => <ToggleDemo />,
}

export const ToggleOutlineStory: Story = {
  name: "Outline",
  render: () => <ToggleOutline />,
}

export const ToggleTextStory: Story = {
  name: "Text",
  render: () => <ToggleText />,
}

export const ToggleSizesStory: Story = {
  name: "Sizes",
  render: () => <ToggleSizes />,
}

export const ToggleDisabledStory: Story = {
  name: "Disabled",
  render: () => <ToggleDisabled />,
}
