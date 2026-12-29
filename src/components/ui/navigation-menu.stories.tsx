import type { Meta, StoryObj } from "@storybook/react-vite"
import { Link as Link } from "@/lib/next-shims"
import { NavigationMenuItem, NavigationMenuLink, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"

// ---- example 1 ----
function NavigationMenuDemo() {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink
        render={<Link href="/docs" />}
        className={navigationMenuTriggerStyle()}
      >
        Documentation
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

const meta = {
  title: "Components/NavigationMenu",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const NavigationMenuDemoStory: Story = {
  name: "Demo",
  render: () => <NavigationMenuDemo />,
}
