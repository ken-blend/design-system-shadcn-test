import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { addDays } from "date-fns"
import { type DateRange } from "react-day-picker"
import { Card, CardContent } from "@/components/ui/card"

// ---- example 1 ----
function CalendarWithTimezone() {
  const [date, setDate] = React.useState<Date | undefined>(undefined)
  const [timeZone, setTimeZone] = React.useState<string | undefined>(undefined)

  React.useEffect(() => {
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
  }, [])

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      timeZone={timeZone}
    />
  )
}

// ---- example 2 ----
function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-lg border"
      captionLayout="dropdown"
    />
  )
}

// ---- example 3 ----
function CalendarBasic() {
  return <Calendar mode="single" className="rounded-lg border" />
}

// ---- example 4 ----
function CalendarRange() {
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 12),
    to: addDays(new Date(new Date().getFullYear(), 0, 12), 30),
  })

  return (
    <Calendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={setDateRange}
      numberOfMonths={2}
      className="rounded-lg border"
    />
  )
}

// ---- example 5 ----
function CalendarCaption() {
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      className="rounded-lg border"
    />
  )
}

// ---- example 6 ----
function CalendarBookedDates() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(new Date().getFullYear(), 0, 6)
  )
  const bookedDates = Array.from(
    { length: 15 },
    (_, i) => new Date(new Date().getFullYear(), 0, 12 + i)
  )

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          defaultMonth={date}
          selected={date}
          onSelect={setDate}
          disabled={bookedDates}
          modifiers={{
            booked: bookedDates,
          }}
          modifiersClassNames={{
            booked: "[&>button]:line-through opacity-100",
          }}
        />
      </CardContent>
    </Card>
  )
}

// ---- example 7 ----
function CalendarWeekNumbers() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(new Date().getFullYear(), 0, 12)
  )

  return (
    <Card className="mx-auto w-fit p-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          defaultMonth={date}
          selected={date}
          onSelect={setDate}
          showWeekNumber
        />
      </CardContent>
    </Card>
  )
}

const meta = {
  title: "Components/Calendar",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const CalendarWithTimezoneStory: Story = {
  name: "With Timezone",
  render: () => <CalendarWithTimezone />,
}

export const CalendarDemoStory: Story = {
  name: "Demo",
  render: () => <CalendarDemo />,
}

export const CalendarBasicStory: Story = {
  name: "Basic",
  render: () => <CalendarBasic />,
}

export const CalendarRangeStory: Story = {
  name: "Range",
  render: () => <CalendarRange />,
}

export const CalendarCaptionStory: Story = {
  name: "Caption",
  render: () => <CalendarCaption />,
}

export const CalendarBookedDatesStory: Story = {
  name: "Booked Dates",
  render: () => <CalendarBookedDates />,
}

export const CalendarWeekNumbersStory: Story = {
  name: "Week Numbers",
  render: () => <CalendarWeekNumbers />,
}
