import type { Meta, StoryObj } from "@storybook/react-vite"
import { CheckCircle2Icon, InfoIcon, AlertCircleIcon, AlertTriangleIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle, AlertAction } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

// ---- example 1 ----
function AlertDemo() {
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          Your payment of $29.99 has been processed. A receipt has been sent to
          your email address.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>
          We&apos;ve added dark mode support. You can enable it in your account
          settings.
        </AlertDescription>
      </Alert>
    </div>
  )
}

// ---- example 2 ----
function AlertBasic() {
  return (
    <Alert className="max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected
        immediately.
      </AlertDescription>
    </Alert>
  )
}

// ---- example 3 ----
function AlertDestructive() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircleIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your payment could not be processed. Please check your payment method
        and try again.
      </AlertDescription>
    </Alert>
  )
}

// ---- example 4 ----
function AlertActionExample() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Dark mode is now available</AlertTitle>
      <AlertDescription>
        Enable it under your profile settings to get started.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="default">
          Enable
        </Button>
      </AlertAction>
    </Alert>
  )
}

// ---- example 5 ----
function AlertColors() {
  return (
    <Alert className="max-w-md border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
      <AlertTriangleIcon />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription>
        Renew now to avoid service interruption or upgrade to a paid plan to
        continue using the service.
      </AlertDescription>
    </Alert>
  )
}

const meta = {
  title: "Components/Alert",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const AlertDemoStory: Story = {
  name: "Demo",
  render: () => <AlertDemo />,
}

export const AlertBasicStory: Story = {
  name: "Basic",
  render: () => <AlertBasic />,
}

export const AlertDestructiveStory: Story = {
  name: "Destructive",
  render: () => <AlertDestructive />,
}

export const AlertActionExampleStory: Story = {
  name: "Action Example",
  render: () => <AlertActionExample />,
}

export const AlertColorsStory: Story = {
  name: "Colors",
  render: () => <AlertColors />,
}
