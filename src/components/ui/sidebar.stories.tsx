import type { Meta, StoryObj } from "@storybook/react-vite"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, useSidebar } from "@/components/ui/sidebar"

// ---- example 1 ----
function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

// ---- example 2 ----
function CustomTrigger() {
  const { toggleSidebar } = useSidebar()

  return <button onClick={toggleSidebar}>Toggle Sidebar</button>
}

const meta = {
  title: "Components/Sidebar",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const AppSidebarStory: Story = {
  name: "App Sidebar",
  render: () => <AppSidebar />,
}

export const CustomTriggerStory: Story = {
  name: "Custom Trigger",
  render: () => <CustomTrigger />,
}
