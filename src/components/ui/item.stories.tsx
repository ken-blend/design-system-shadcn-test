import type { Meta, StoryObj } from "@storybook/react-vite"
import { ShieldAlertIcon, ChevronRightIcon, ExternalLinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

// ---- example 1 ----
function ItemIcon() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>
            New login detected from unknown device.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
}

// ---- example 2 ----
function ItemLink() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item render={<a href="#"><ItemContent>
          <ItemTitle>Visit our documentation</ItemTitle>
          <ItemDescription>
            Learn how to get started with our components.
          </ItemDescription>
        </ItemContent><ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions></a>} />
      <Item variant="outline" render={<a href="#" target="_blank" rel="noopener noreferrer"><ItemContent>
          <ItemTitle>External resource</ItemTitle>
          <ItemDescription>
            Opens in a new tab with security attributes.
          </ItemDescription>
        </ItemContent><ItemActions>
          <ExternalLinkIcon className="size-4" />
        </ItemActions></a>} />
    </div>
  )
}

const meta = {
  title: "Components/Item",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ItemIconStory: Story = {
  name: "Icon",
  render: () => <ItemIcon />,
}

export const ItemLinkStory: Story = {
  name: "Link",
  render: () => <ItemLink />,
}
