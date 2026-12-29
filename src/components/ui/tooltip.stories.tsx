import type { Meta, StoryObj } from "@storybook/react-vite"
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { SaveIcon } from "lucide-react"
import { Kbd } from "@/components/ui/kbd"

// ---- example 1 ----
function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}

// ---- example 2 ----
function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline">Hover</Button>} />
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  )
}

// ---- example 3 ----
function TooltipSides() {
  return (
    <div className="flex flex-wrap gap-2">
      {(["left", "top", "bottom", "right"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" className="w-fit capitalize">{side}</Button>} />
          <TooltipContent side={side}>
            <p>Add to library</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

// ---- example 4 ----
function TooltipKeyboard() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon-sm"><SaveIcon /></Button>} />
      <TooltipContent>
        Save Changes <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}

// ---- example 5 ----
function TooltipDisabled() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger render={<span className="inline-block w-fit"><Button variant="outline" disabled>
            Disabled
          </Button></span>} />
        <TooltipContent>
          <p>This feature is currently unavailable</p>
        </TooltipContent>
      </Tooltip>
    </>
  )
}

const meta = {
  title: "Components/Tooltip",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const RootLayoutStory: Story = {
  name: "Root Layout",
  render: () => <RootLayout />,
}

export const TooltipDemoStory: Story = {
  name: "Demo",
  render: () => <TooltipDemo />,
}

export const TooltipSidesStory: Story = {
  name: "Sides",
  render: () => <TooltipSides />,
}

export const TooltipKeyboardStory: Story = {
  name: "Keyboard",
  render: () => <TooltipKeyboard />,
}

export const TooltipDisabledStory: Story = {
  name: "Disabled",
  render: () => <TooltipDisabled />,
}
