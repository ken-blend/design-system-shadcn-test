import type { Meta, StoryObj } from "@storybook/react-vite"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Button } from "@/components/ui/button"

// ---- example 1 ----
function TextareaDemo() {
  return <Textarea placeholder="Type your message here." />
}

// ---- example 2 ----
function TextareaField() {
  return (
    <Field>
      <FieldLabel htmlFor="textarea-message">Message</FieldLabel>
      <FieldDescription>Enter your message below.</FieldDescription>
      <Textarea id="textarea-message" placeholder="Type your message here." />
    </Field>
  )
}

// ---- example 3 ----
function TextareaDisabled() {
  return (
    <Field data-disabled>
      <FieldLabel htmlFor="textarea-disabled">Message</FieldLabel>
      <Textarea
        id="textarea-disabled"
        placeholder="Type your message here."
        disabled
      />
    </Field>
  )
}

// ---- example 4 ----
function TextareaInvalid() {
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="textarea-invalid">Message</FieldLabel>
      <Textarea
        id="textarea-invalid"
        placeholder="Type your message here."
        aria-invalid
      />
      <FieldDescription>Please enter a valid message.</FieldDescription>
    </Field>
  )
}

// ---- example 5 ----
function TextareaButton() {
  return (
    <div className="grid w-full gap-2">
      <Textarea placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}

const meta = {
  title: "Components/Textarea",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const TextareaDemoStory: Story = {
  name: "Demo",
  render: () => <TextareaDemo />,
}

export const TextareaFieldStory: Story = {
  name: "Field",
  render: () => <TextareaField />,
}

export const TextareaDisabledStory: Story = {
  name: "Disabled",
  render: () => <TextareaDisabled />,
}

export const TextareaInvalidStory: Story = {
  name: "Invalid",
  render: () => <TextareaInvalid />,
}

export const TextareaButtonStory: Story = {
  name: "Button",
  render: () => <TextareaButton />,
}
