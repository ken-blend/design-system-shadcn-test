import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

// ---- example 1 ----
function Example() {
  const [open, setOpen] = React.useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </Collapsible>
  )
}

// ---- example 2 ----
function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }

const meta = {
  title: "Components/Collapsible",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ExampleStory: Story = {
  name: "Example",
  render: () => <Example />,
}

export const CollapsibleStory: Story = {
  name: "Collapsible",
  render: () => <Collapsible />,
}

export const CollapsibleTriggerStory: Story = {
  name: "Trigger",
  render: () => <CollapsibleTrigger />,
}

export const CollapsibleContentStory: Story = {
  name: "Content",
  render: () => <CollapsibleContent />,
}
