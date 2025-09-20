import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  description: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon: React.ReactNode
}

export function StatCard({ title, value, description, trend, trendValue, icon }: StatCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-green-600"
      case "down":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && trendValue && (
          <div className="flex items-center space-x-1 mt-2">
            {getTrendIcon()}
            <span className={`text-xs ${getTrendColor()}`}>{trendValue}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const stats = [
    {
      title: "Total Batches",
      value: "12,847",
      description: "Tracked this month",
      trend: "up" as const,
      trendValue: "+12.5%",
      icon: <div className="h-4 w-4 bg-primary rounded-full" />,
    },
    {
      title: "Active Farmers",
      value: "1,234",
      description: "Registered collectors",
      trend: "up" as const,
      trendValue: "+8.2%",
      icon: <div className="h-4 w-4 bg-secondary rounded-full" />,
    },
    {
      title: "Quality Score",
      value: "98.7%",
      description: "Average batch quality",
      trend: "up" as const,
      trendValue: "+2.1%",
      icon: <div className="h-4 w-4 bg-chart-1 rounded-full" />,
    },
    {
      title: "Compliance Rate",
      value: "99.8%",
      description: "Regulatory compliance",
      trend: "neutral" as const,
      trendValue: "0.0%",
      icon: <div className="h-4 w-4 bg-chart-2 rounded-full" />,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}
