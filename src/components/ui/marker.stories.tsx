import type { Meta, StoryObj } from "@storybook/react-vite"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { GitBranchIcon, SearchIcon, FileTextIcon, BookOpenCheck, RotateCcwIcon } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "sonner"

// ---- example 1 ----
function MarkerLinkDemo() {
  return (
    <Marker render={<a href="#" />}>
      <MarkerContent>View the pull request</MarkerContent>
    </Marker>
  )
}

// ---- example 2 ----
function MarkerDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent className="shimmer">Thinking...</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Conversation compacted</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 3 ----
function MarkerVariantsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker>
        <MarkerContent>A default marker for inline notes.</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>A separator marker</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>A border marker for row boundaries.</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 4 ----
function MarkerStatusDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Compacting conversation</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Running tests</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 5 ----
function MarkerShimmerDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker role="status">
        <MarkerContent className="shimmer">Thinking...</MarkerContent>
      </Marker>
      <Marker variant="separator" role="status">
        <MarkerContent className="shimmer">Reading 4 files</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 6 ----
function MarkerSeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Worked for 42s</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Conversation compacted</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 7 ----
function MarkerBorderDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 py-12">
      <Marker variant="border">
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to release-candidate</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Reviewed 8 related files</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <FileTextIcon />
        </MarkerIcon>
        <MarkerContent>Opened implementation notes</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 8 ----
function MarkerIconDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-12 py-12">
      <Marker>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <SearchIcon />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker className="flex-col">
        <MarkerIcon>
          <BookOpenCheck />
        </MarkerIcon>
        <MarkerContent>Syncing completed</MarkerContent>
      </Marker>
    </div>
  )
}

// ---- example 9 ----
function MarkerLinkButtonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker render={<a href="#links-and-buttons"><MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon><MarkerContent>View the pull request</MarkerContent></a>} />
      <Marker render={<button type="button" className="transition-colors hover:text-foreground" onClick={() => toast("You clicked the revert button")}><MarkerIcon>
          <RotateCcwIcon />
        </MarkerIcon><MarkerContent>Revert this change</MarkerContent></button>} />
    </div>
  )
}

const meta = {
  title: "Components/Marker",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const MarkerLinkDemoStory: Story = {
  name: "Link Demo",
  render: () => <MarkerLinkDemo />,
}

export const MarkerDemoStory: Story = {
  name: "Demo",
  render: () => <MarkerDemo />,
}

export const MarkerVariantsDemoStory: Story = {
  name: "Variants Demo",
  render: () => <MarkerVariantsDemo />,
}

export const MarkerStatusDemoStory: Story = {
  name: "Status Demo",
  render: () => <MarkerStatusDemo />,
}

export const MarkerShimmerDemoStory: Story = {
  name: "Shimmer Demo",
  render: () => <MarkerShimmerDemo />,
}

export const MarkerSeparatorDemoStory: Story = {
  name: "Separator Demo",
  render: () => <MarkerSeparatorDemo />,
}

export const MarkerBorderDemoStory: Story = {
  name: "Border Demo",
  render: () => <MarkerBorderDemo />,
}

export const MarkerIconDemoStory: Story = {
  name: "Icon Demo",
  render: () => <MarkerIconDemo />,
}

export const MarkerLinkButtonDemoStory: Story = {
  name: "Link Button Demo",
  render: () => <MarkerLinkButtonDemo />,
}
