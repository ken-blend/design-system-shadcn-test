import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, CircleFadingArrowUpIcon } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { IconGitBranch, IconGitFork } from "@tabler/icons-react"
import { Spinner } from "@/components/ui/spinner"

// ---- example 1 ----
function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}

// ---- example 2 ----
function ButtonDefault() {
  return <Button>Button</Button>
}

// ---- example 3 ----
function ButtonOutline() {
  return <Button variant="outline">Outline</Button>
}

// ---- example 4 ----
function ButtonSecondary() {
  return <Button variant="secondary">Secondary</Button>
}

// ---- example 5 ----
function ButtonGhost() {
  return <Button variant="ghost">Ghost</Button>
}

// ---- example 6 ----
function ButtonDestructive() {
  return <Button variant="destructive">Destructive</Button>
}

// ---- example 7 ----
function ButtonLink() {
  return <Button variant="link">Link</Button>
}

// ---- example 8 ----
function ButtonIcon() {
  return (
    <Button variant="outline" size="icon">
      <CircleFadingArrowUpIcon />
    </Button>
  )
}

// ---- example 9 ----
function ButtonWithIcon() {
  return (
    <div className="flex gap-2">
      <Button variant="outline">
        <IconGitBranch data-icon="inline-start" /> New Branch
      </Button>
      <Button variant="outline">
        Fork
        <IconGitFork data-icon="inline-end" />
      </Button>
    </div>
  )
}

// ---- example 10 ----
function ButtonRounded() {
  return (
    <div className="flex gap-2">
      <Button className="rounded-full">Get Started</Button>
      <Button variant="outline" size="icon" className="rounded-full">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}

// ---- example 11 ----
function ButtonLoading() {
  return (
    <div className="flex gap-2">
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        Generating
      </Button>
      <Button variant="secondary" disabled>
        Downloading
        <Spinner data-icon="inline-start" />
      </Button>
    </div>
  )
}

// ---- example 12 ----
function ButtonRender() {
  return (
    <a
      href="#"
      className={buttonVariants({ variant: "secondary", size: "sm" })}
    >
      Login
    </a>
  )
}

const meta = {
  title: "Components/Button",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ButtonDemoStory: Story = {
  name: "Demo",
  render: () => <ButtonDemo />,
}

export const ButtonDefaultStory: Story = {
  name: "Default",
  render: () => <ButtonDefault />,
}

export const ButtonOutlineStory: Story = {
  name: "Outline",
  render: () => <ButtonOutline />,
}

export const ButtonSecondaryStory: Story = {
  name: "Secondary",
  render: () => <ButtonSecondary />,
}

export const ButtonGhostStory: Story = {
  name: "Ghost",
  render: () => <ButtonGhost />,
}

export const ButtonDestructiveStory: Story = {
  name: "Destructive",
  render: () => <ButtonDestructive />,
}

export const ButtonLinkStory: Story = {
  name: "Link",
  render: () => <ButtonLink />,
}

export const ButtonIconStory: Story = {
  name: "Icon",
  render: () => <ButtonIcon />,
}

export const ButtonWithIconStory: Story = {
  name: "With Icon",
  render: () => <ButtonWithIcon />,
}

export const ButtonRoundedStory: Story = {
  name: "Rounded",
  render: () => <ButtonRounded />,
}

export const ButtonLoadingStory: Story = {
  name: "Loading",
  render: () => <ButtonLoading />,
}

export const ButtonRenderStory: Story = {
  name: "Render",
  render: () => <ButtonRender />,
}
