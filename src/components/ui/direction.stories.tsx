import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DirectionProvider, useDirection } from "@/components/ui/direction"

// The docs page for Direction has no standalone example (its only code block is
// the component source), so this story is written by hand against the same API.
function DirectionReadout() {
  const direction = useDirection()
  return <p className="text-sm">Current direction: {direction}</p>
}

function DirectionDemo() {
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr")
  return (
    <DirectionProvider direction={direction}>
      <div className="flex flex-col items-start gap-3">
        <DirectionReadout />
        <Button
          variant="outline"
          onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}
        >
          Toggle direction
        </Button>
      </div>
    </DirectionProvider>
  )
}

const meta = {
  title: "Components/Direction",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const DirectionDemoStory: Story = {
  name: "Demo",
  render: () => <DirectionDemo />,
}
