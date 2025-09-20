"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const harvestData = [
  { month: "Jan", volume: 2400, target: 2800 },
  { month: "Feb", volume: 1398, target: 2800 },
  { month: "Mar", volume: 9800, target: 2800 },
  { month: "Apr", volume: 3908, target: 2800 },
  { month: "May", volume: 4800, target: 2800 },
  { month: "Jun", volume: 3800, target: 2800 },
  { month: "Jul", volume: 4300, target: 2800 },
  { month: "Aug", volume: 5200, target: 2800 },
  { month: "Sep", volume: 4100, target: 2800 },
  { month: "Oct", volume: 3600, target: 2800 },
  { month: "Nov", volume: 2900, target: 2800 },
  { month: "Dec", volume: 3100, target: 2800 },
]

const chartConfig = {
  volume: {
    label: "Harvest Volume",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "Target",
    color: "hsl(var(--chart-2))",
  },
}

export function HarvestChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Harvest Volumes</CardTitle>
        <CardDescription>Actual vs target harvest volumes (in kg)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={harvestData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="volume" fill="var(--color-chart-1)" radius={4} />
              <Bar dataKey="target" fill="var(--color-chart-2)" radius={4} opacity={0.3} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
