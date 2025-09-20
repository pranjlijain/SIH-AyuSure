"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QrCode, Camera, Search } from "lucide-react"

interface QRScannerProps {
  onScan: (batchId: string) => void
}

export function QRScanner({ onScan }: QRScannerProps) {
  const [manualInput, setManualInput] = useState("")
  const [isScanning, setIsScanning] = useState(false)

  const handleManualSubmit = () => {
    if (manualInput.trim()) {
      onScan(manualInput.trim())
      setManualInput("")
    }
  }

  const simulateQRScan = () => {
    setIsScanning(true)
    // Simulate scanning delay
    setTimeout(() => {
      setIsScanning(false)
      onScan("BATCH-ASHWA-20250905-001")
    }, 2000)
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <QrCode className="h-16 w-16 text-primary mx-auto mb-4" />
        <CardTitle>Scan Product QR Code</CardTitle>
        <CardDescription>
          Scan the QR code on your Ayurvedic herb product to view its complete traceability information
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Camera Scanner */}
        <div className="text-center">
          <Button
            onClick={simulateQRScan}
            disabled={isScanning}
            className="w-full bg-primary hover:bg-primary/90"
            size="lg"
          >
            <Camera className="h-5 w-5 mr-2" />
            {isScanning ? "Scanning..." : "Open Camera Scanner"}
          </Button>
          {isScanning && (
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <div className="animate-pulse text-center">
                <div className="w-32 h-32 border-4 border-primary border-dashed rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <QrCode className="h-12 w-12 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Scanning QR code...</p>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or enter manually</span>
          </div>
        </div>

        {/* Manual Input */}
        <div className="space-y-3">
          <Input
            placeholder="Enter batch ID (e.g., BATCH-ASHWA-20250905-001)"
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleManualSubmit()}
          />
          <Button onClick={handleManualSubmit} variant="outline" className="w-full bg-transparent">
            <Search className="h-4 w-4 mr-2" />
            Search Batch
          </Button>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Try scanning batch: BATCH-ASHWA-20250905-001</p>
        </div>
      </CardContent>
    </Card>
  )
}
