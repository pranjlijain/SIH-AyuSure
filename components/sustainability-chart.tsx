"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const sustainabilityData = [
  { name: "Organic Certified", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Sustainable Practices", value: 35, color: "hsl(var(--chart-2))" },
  { name: "Traditional Methods", value: 15, color: "hsl(var(--chart-3))" },
  { name: "In Transition", value: 5, color: "hsl(var(--chart-4))" },
]

const chartConfig = {
  value: {
    label: "Percentage",
  },
}

export function SustainabilityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sustainability Distribution</CardTitle>
        <CardDescription>Farming practices across all registered farmers</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sustainabilityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {sustainabilityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {sustainabilityData.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-muted-foreground">
                {item.name}: {item.value}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
