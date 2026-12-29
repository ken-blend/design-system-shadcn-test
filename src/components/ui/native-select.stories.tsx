import type { Meta, StoryObj } from "@storybook/react-vite"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

// ---- example 1 ----
function NativeSelectDemo() {
  return (
    <NativeSelect>
      <NativeSelectOption value="">Select status</NativeSelectOption>
      <NativeSelectOption value="todo">Todo</NativeSelectOption>
      <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
      <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
    </NativeSelect>
  )
}

// ---- example 2 ----
function NativeSelectDisabled() {
  return (
    <NativeSelect disabled>
      <NativeSelectOption value="">Disabled</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    </NativeSelect>
  )
}

// ---- example 3 ----
function NativeSelectInvalid() {
  return (
    <NativeSelect aria-invalid="true">
      <NativeSelectOption value="">Error state</NativeSelectOption>
      <NativeSelectOption value="apple">Apple</NativeSelectOption>
      <NativeSelectOption value="banana">Banana</NativeSelectOption>
      <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
    </NativeSelect>
  )
}

const meta = {
  title: "Components/NativeSelect",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const NativeSelectDemoStory: Story = {
  name: "Demo",
  render: () => <NativeSelectDemo />,
}

export const NativeSelectDisabledStory: Story = {
  name: "Disabled",
  render: () => <NativeSelectDisabled />,
}

export const NativeSelectInvalidStory: Story = {
  name: "Invalid",
  render: () => <NativeSelectInvalid />,
}
