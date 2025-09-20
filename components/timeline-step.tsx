"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

interface TimelineStepProps {
  step: number
  title: string
  description: string
  icon: React.ReactNode
  isLast?: boolean
}

export function TimelineStep({ step, title, description, icon, isLast = false }: TimelineStepProps) {
  return (
    <div className="flex items-start space-x-4">
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
          {icon}
        </div>
        {!isLast && <div className="w-0.5 h-16 bg-border mt-4" />}
      </div>
      <Card className="flex-1 mb-8">
        <CardContent className="p-6">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm font-medium text-primary">Step {step}</span>
            <CheckCircle className="h-4 w-4 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </div>
  )
}
