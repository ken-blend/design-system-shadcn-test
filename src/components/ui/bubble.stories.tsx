import type { Meta, StoryObj } from "@storybook/react-vite"
import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble"
import { CheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// ---- example 1 ----
function BubbleLinkDemo() {
  return (
    <Bubble variant="muted">
      <BubbleContent render={<button />}>Click here</BubbleContent>
    </Bubble>
  )
}

// ---- example 2 ----
function BubbleAlignmentDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Bubble variant="muted">
        <BubbleContent>
          This bubble is aligned to the start. This is the default alignment.
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          This bubble is aligned to the end. Use this for user messages.
        </BubbleContent>
      </Bubble>
    </div>
  )
}

// ---- example 3 ----
function BubbleTooltipDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 py-12">
      <Bubble variant="secondary">
        <BubbleContent>Did you remove the stale route?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, removed it from the registry.</BubbleContent>
        <BubbleReactions>
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon-xs"><CheckIcon /></Button>} />
            <TooltipContent>Read on Jan 5, 2026 at 4:32 PM</TooltipContent>
          </Tooltip>
        </BubbleReactions>
      </Bubble>
    </div>
  )
}

const meta = {
  title: "Components/Bubble",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const BubbleLinkDemoStory: Story = {
  name: "Link Demo",
  render: () => <BubbleLinkDemo />,
}

export const BubbleAlignmentDemoStory: Story = {
  name: "Alignment Demo",
  render: () => <BubbleAlignmentDemo />,
}

export const BubbleTooltipDemoStory: Story = {
  name: "Tooltip Demo",
  render: () => <BubbleTooltipDemo />,
}
