import type { Meta, StoryObj } from "@storybook/react-vite"
import { ButtonGroupText, ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { Label } from "@/components/ui/label"
import { MinusIcon, PlusIcon, AudioLinesIcon, SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { IconPlus } from "@tabler/icons-react"

// ---- example 1 ----
function ButtonGroupTextDemo() {
  return (
    <ButtonGroup>
      <ButtonGroupText render={<Label htmlFor="name" />}>Text</ButtonGroupText>
      <Input placeholder="Type something here..." id="name" />
    </ButtonGroup>
  )
}

// ---- example 2 ----
function ButtonGroupOrientation() {
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label="Media controls"
      className="h-fit"
    >
      <Button variant="outline" size="icon">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}

// ---- example 3 ----
function ButtonGroupNested() {
  return (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon">
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput placeholder="Send a message..." />
          <Tooltip>
            <TooltipTrigger render={<InputGroupAddon align="inline-end"><AudioLinesIcon /></InputGroupAddon>} />
            <TooltipContent>Voice Mode</TooltipContent>
          </Tooltip>
        </InputGroup>
      </ButtonGroup>
    </ButtonGroup>
  )
}

// ---- example 4 ----
function ButtonGroupSeparatorDemo() {
  return (
    <ButtonGroup>
      <Button variant="secondary" size="sm">
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="sm">
        Paste
      </Button>
    </ButtonGroup>
  )
}

// ---- example 5 ----
function ButtonGroupSplit() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Button</Button>
      <ButtonGroupSeparator />
      <Button size="icon" variant="secondary">
        <IconPlus />
      </Button>
    </ButtonGroup>
  )
}

// ---- example 6 ----
function ButtonGroupInput() {
  return (
    <ButtonGroup>
      <Input placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  )
}

const meta = {
  title: "Components/ButtonGroup",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ButtonGroupTextDemoStory: Story = {
  name: "Text Demo",
  render: () => <ButtonGroupTextDemo />,
}

export const ButtonGroupOrientationStory: Story = {
  name: "Orientation",
  render: () => <ButtonGroupOrientation />,
}

export const ButtonGroupNestedStory: Story = {
  name: "Nested",
  render: () => <ButtonGroupNested />,
}

export const ButtonGroupSeparatorDemoStory: Story = {
  name: "Separator Demo",
  render: () => <ButtonGroupSeparatorDemo />,
}

export const ButtonGroupSplitStory: Story = {
  name: "Split",
  render: () => <ButtonGroupSplit />,
}

export const ButtonGroupInputStory: Story = {
  name: "Input",
  render: () => <ButtonGroupInput />,
}
