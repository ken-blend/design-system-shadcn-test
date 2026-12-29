import type { Meta, StoryObj } from "@storybook/react-vite"
import { Slider } from "@/components/ui/slider"
import * as React from "react"
import { Label } from "@/components/ui/label"
import { useTranslation, type Translations } from "@/lib/language-selector"

// ---- example 1 ----
function SliderDemo() {
  return (
    <Slider
      defaultValue={[75]}
      max={100}
      step={1}
      className="mx-auto w-full max-w-xs"
    />
  )
}

// ---- example 2 ----
function SliderRange() {
  return (
    <Slider
      defaultValue={[25, 50]}
      max={100}
      step={5}
      className="mx-auto w-full max-w-xs"
    />
  )
}

// ---- example 3 ----
function SliderMultiple() {
  return (
    <Slider
      defaultValue={[10, 20, 70]}
      max={100}
      step={10}
      className="mx-auto w-full max-w-xs"
    />
  )
}

// ---- example 4 ----
function SliderVertical() {
  return (
    <div className="mx-auto flex w-full max-w-xs items-center justify-center gap-6">
      <Slider
        defaultValue={[50]}
        max={100}
        step={1}
        orientation="vertical"
        className="h-40"
      />
      <Slider
        defaultValue={[25]}
        max={100}
        step={1}
        orientation="vertical"
        className="h-40"
      />
    </div>
  )
}

// ---- example 5 ----
function SliderControlled() {
  const [value, setValue] = React.useState([0.3, 0.7])

  return (
    <div className="mx-auto grid w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor="slider-demo-temperature">Temperature</Label>
        <span className="text-sm text-muted-foreground">
          {value.join(", ")}
        </span>
      </div>
      <Slider
        id="slider-demo-temperature"
        value={value}
        onValueChange={(value) => setValue(value as number[])}
        min={0}
        max={1}
        step={0.1}
      />
    </div>
  )
}

// ---- example 6 ----
function SliderDisabled() {
  return (
    <Slider
      defaultValue={[50]}
      max={100}
      step={1}
      disabled
      className="mx-auto w-full max-w-xs"
    />
  )
}

// ---- example 7 ----
const translations: Translations = {
  en: {
    dir: "ltr",
    values: {},
  },
  ar: {
    dir: "rtl",
    values: {},
  },
  he: {
    dir: "rtl",
    values: {},
  },
}

function SliderRtl() {
  const { dir } = useTranslation(translations, "ar")

  return (
    <Slider
      defaultValue={[75]}
      max={100}
      step={1}
      className="mx-auto w-full max-w-xs"
      dir={dir}
    />
  )
}

const meta = {
  title: "Components/Slider",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const SliderDemoStory: Story = {
  name: "Demo",
  render: () => <SliderDemo />,
}

export const SliderRangeStory: Story = {
  name: "Range",
  render: () => <SliderRange />,
}

export const SliderMultipleStory: Story = {
  name: "Multiple",
  render: () => <SliderMultiple />,
}

export const SliderVerticalStory: Story = {
  name: "Vertical",
  render: () => <SliderVertical />,
}

export const SliderControlledStory: Story = {
  name: "Controlled",
  render: () => <SliderControlled />,
}

export const SliderDisabledStory: Story = {
  name: "Disabled",
  render: () => <SliderDisabled />,
}

export const SliderRtlStory: Story = {
  name: "Rtl",
  render: () => <SliderRtl />,
}
