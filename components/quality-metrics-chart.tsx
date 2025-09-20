"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"

const qualityData = [
  { month: "Jan", moisture: 9.2, pesticides: 0.1, purity: 98.5 },
  { month: "Feb", moisture: 8.8, pesticides: 0.0, purity: 99.1 },
  { month: "Mar", moisture: 9.5, pesticides: 0.2, purity: 98.8 },
  { month: "Apr", moisture: 8.9, pesticides: 0.0, purity: 99.3 },
  { month: "May", moisture: 9.1, pesticides: 0.1, purity: 98.9 },
  { month: "Jun", moisture: 8.7, pesticides: 0.0, purity: 99.2 },
  { month: "Jul", moisture: 9.3, pesticides: 0.1, purity: 98.7 },
  { month: "Aug", moisture: 8.6, pesticides: 0.0, purity: 99.4 },
  { month: "Sep", moisture: 9.0, pesticides: 0.0, purity: 99.1 },
  { month: "Oct", moisture: 8.9, pesticides: 0.1, purity: 98.8 },
  { month: "Nov", moisture: 9.2, pesticides: 0.0, purity: 99.0 },
  { month: "Dec", moisture: 8.8, pesticides: 0.0, purity: 99.2 },
]

const chartConfig = {
  moisture: {
    label: "Moisture %",
    color: "hsl(var(--chart-1))",
  },
  pesticides: {
    label: "Pesticides ppm",
    color: "hsl(var(--chart-2))",
  },
  purity: {
    label: "Purity %",
    color: "hsl(var(--chart-3))",
  },
}

export function QualityMetricsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quality Metrics Trends</CardTitle>
        <CardDescription>Monthly quality parameters across all batches</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={qualityData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="moisture"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-1)" }}
              />
              <Line
                type="monotone"
                dataKey="pesticides"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-2)" }}
              />
              <Line
                type="monotone"
                dataKey="purity"
                stroke="var(--color-chart-3)"
                strokeWidth={2}
                dot={{ fill: "var(--color-chart-3)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
