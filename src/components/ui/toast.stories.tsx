import type { Meta, StoryObj } from "@storybook/react-vite"
import { Toaster, toast } from "@/components/ui/toast"
import { Button } from "@/components/ui/button"

// ---- example 1 ----
function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  )
}

// ---- example 2 ----
function RootLayout2({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}

// ---- example 3 ----
function ToastDemo() {
  function showToast() {
    const id = toast.add({
      title: "Event created",
      description: "Sunday, December 3 at 9:00 AM",
      actionProps: {
        children: "Undo",
        onClick() {
          toast.close(id)
        },
      },
    })
  }

  return (
    <Button variant="outline" onClick={showToast}>
      Show Toast
    </Button>
  )
}

// ---- example 4 ----
function ToastPromise() {
  function showToast() {
    toast.promise(
      new Promise<{ name: string }>((resolve) => {
        window.setTimeout(() => resolve({ name: "Event" }), 2000)
      }),
      {
        loading: "Creating event…",
        success: (data) => `${data.name} created.`,
        error: "Could not create event.",
      }
    )
  }

  return (
    <Button variant="outline" onClick={showToast}>
      Create Event
    </Button>
  )
}

const meta = {
  title: "Components/Toast",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const RootLayoutStory: Story = {
  name: "Root Layout",
  render: () => <RootLayout />,
}

export const RootLayout2Story: Story = {
  name: "Root Layout",
  render: () => <RootLayout2 />,
}

export const ToastDemoStory: Story = {
  name: "Demo",
  render: () => <ToastDemo />,
}

export const ToastPromiseStory: Story = {
  name: "Promise",
  render: () => <ToastPromise />,
}
