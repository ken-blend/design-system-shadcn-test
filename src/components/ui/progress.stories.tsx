import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"

// ---- example 1 ----
function ProgressDemo() {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <Progress value={progress} className="w-[60%]" />
}

// ---- example 2 ----
function ProgressWithLabel() {
  return (
    <Progress value={56} className="w-full max-w-sm">
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}

// ---- example 3 ----
function ProgressControlled() {
  const [value, setValue] = React.useState(50)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={value} className="w-full" />
      <Slider
        value={value}
        onValueChange={(value) => setValue(value as number)}
        min={0}
        max={100}
        step={1}
      />
    </div>
  )
}

const meta = {
  title: "Components/Progress",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ProgressDemoStory: Story = {
  name: "Demo",
  render: () => <ProgressDemo />,
}

export const ProgressWithLabelStory: Story = {
  name: "With Label",
  render: () => <ProgressWithLabel />,
}

export const ProgressControlledStory: Story = {
  name: "Controlled",
  render: () => <ProgressControlled />,
}
