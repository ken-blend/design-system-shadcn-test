import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

// ---- example 1 ----
const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

function ExampleCombobox() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 2 ----
type Framework = {
  label: string
  value: string
}

const frameworks2: Framework[] = [
  { label: "Next.js", value: "next" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "Nuxt", value: "nuxt" },
]

function ExampleComboboxCustomItems() {
  return (
    <Combobox
      items={frameworks2}
      itemToStringValue={(framework) => framework.label}
    >
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(framework) => (
            <ComboboxItem key={framework.value} value={framework}>
              {framework.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 3 ----
const frameworks3 = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

function ComboboxBasic() {
  return (
    <Combobox items={frameworks3}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 4 ----
const frameworks4 = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

function ComboboxWithClear() {
  return (
    <Combobox items={frameworks4} defaultValue={frameworks4[0]}>
      <ComboboxInput placeholder="Select a framework" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 5 ----
const frameworks5 = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

function ComboboxInvalid() {
  return (
    <Combobox items={frameworks5}>
      <ComboboxInput placeholder="Select a framework" aria-invalid="true" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 6 ----
const frameworks6 = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

function ComboboxDisabled() {
  return (
    <Combobox items={frameworks6}>
      <ComboboxInput placeholder="Select a framework" disabled />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

// ---- example 7 ----
const frameworks7 = [
  "Next.js",
  "SvelteKit",
  "Nuxt.js",
  "Remix",
  "Astro",
] as const

function ComboboxAutoHighlight() {
  return (
    <Combobox items={frameworks7} autoHighlight>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const meta = {
  title: "Components/Combobox",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ExampleComboboxStory: Story = {
  name: "Example Combobox",
  render: () => <ExampleCombobox />,
}

export const ExampleComboboxCustomItemsStory: Story = {
  name: "Example Combobox Custom Items",
  render: () => <ExampleComboboxCustomItems />,
}

export const ComboboxBasicStory: Story = {
  name: "Basic",
  render: () => <ComboboxBasic />,
}

export const ComboboxWithClearStory: Story = {
  name: "With Clear",
  render: () => <ComboboxWithClear />,
}

export const ComboboxInvalidStory: Story = {
  name: "Invalid",
  render: () => <ComboboxInvalid />,
}

export const ComboboxDisabledStory: Story = {
  name: "Disabled",
  render: () => <ComboboxDisabled />,
}

export const ComboboxAutoHighlightStory: Story = {
  name: "Auto Highlight",
  render: () => <ComboboxAutoHighlight />,
}
