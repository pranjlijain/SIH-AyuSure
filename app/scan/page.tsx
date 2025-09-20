"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { QRScanner } from "@/components/qr-scanner"
import { ProvenanceDisplay } from "@/components/provenance-display"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QrCode, Shield, Leaf, TrendingUp } from "lucide-react"
import { Footer } from "@/components/footer"

// Mock API function to simulate fetching batch data
const fetchBatchData = async (batchId: string) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock data - in real implementation, this would come from blockchain API
  const mockData = {
    "BATCH-ASHWA-20250905-001": {
      batch_id: "BATCH-ASHWA-20250905-001",
      species: "Ashwagandha (Withania somnifera)",
      collector: {
        id: "FARMER123",
        name: "Ramesh Sharma",
        location: "Neemuch, Madhya Pradesh",
        coordinates: { lat: 23.4567, lng: 77.1234 },
      },
      collection_event: {
        date: "2025-09-01",
        condition: "Sunny, 32°C",
        moisture: "11%",
      },
      processing_step: {
        facility: "Ayush Herbal Processing Unit, Indore",
        date: "2025-09-02",
        method: "Drying & Grinding",
      },
      lab_test: {
        lab: "Central Herbal Testing Lab, Bhopal",
        date: "2025-09-03",
        results: {
          moisture: "9.8%",
          pesticide_residue: "Below Detection Limit",
          DNA_barcode: "Verified",
        },
      },
      compliance: {
        geo_fencing: "Valid",
        sustainability_certificate: "NMPB Verified",
      },
    },
    "BATCH-BRAHMI-20250910-002": {
      batch_id: "BATCH-BRAHMI-20250910-002",
      species: "Brahmi (Bacopa monnieri)",
      collector: {
        id: "FARMER456",
        name: "Priya Patel",
        location: "Udaipur, Rajasthan",
        coordinates: { lat: 24.5854, lng: 73.7125 },
      },
      collection_event: {
        date: "2025-09-10",
        condition: "Cloudy, 29°C",
        moisture: "13%",
      },
      processing_step: {
        facility: "Rajasthan Herbal Processing Center",
        date: "2025-09-11",
        method: "Steam distillation & drying",
      },
      lab_test: {
        lab: "Rajasthan State Testing Lab",
        date: "2025-09-12",
        results: {
          moisture: "10.2%",
          pesticide_residue: "Not Detected",
          DNA_barcode: "Verified",
        },
      },
      compliance: {
        geo_fencing: "Valid",
        sustainability_certificate: "Organic India Certified",
      },
    },
  }

  return mockData[batchId as keyof typeof mockData] || null
}

export default function ScanPage() {
  const [scannedData, setScannedData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleScan = async (batchId: string) => {
    setLoading(true)
    setError("")
    setScannedData(null)

    try {
      const data = await fetchBatchData(batchId)
      if (data) {
        setScannedData(data)
      } else {
        setError("Batch not found. Please check the batch ID and try again.")
      }
    } catch (err) {
      setError("Failed to fetch batch data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setScannedData(null)
    setError("")
  }

  const stats = [
    {
      icon: QrCode,
      title: "Batches Tracked",
      value: "12,847",
      description: "Total batches in system",
    },
    {
      icon: Shield,
      title: "Verified Farmers",
      value: "1,234",
      description: "Registered collectors",
    },
    {
      icon: Leaf,
      title: "Herb Species",
      value: "89",
      description: "Different varieties tracked",
    },
    {
      icon: TrendingUp,
      title: "Success Rate",
      value: "99.8%",
      description: "Successful verifications",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Consumer Portal</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Scan the QR code on your Ayurvedic herb product to access complete traceability information from farm to
              your hands.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="text-center mb-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Fetching batch information...</p>
            </div>
          )}

          {error && (
            <Card className="max-w-md mx-auto mb-8 border-destructive/20 bg-destructive/5">
              <CardContent className="p-6 text-center">
                <p className="text-destructive font-medium">{error}</p>
              </CardContent>
            </Card>
          )}

          {!scannedData && !loading && <QRScanner onScan={handleScan} />}

          {scannedData && <ProvenanceDisplay data={scannedData} onClose={handleClose} />}
        </div>
      </section>

      {/* Statistics Section */}
      {!scannedData && (
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Statistics</h2>
              <p className="text-xl text-muted-foreground">
                Real-time insights into our blockchain traceability network
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center border-border">
                  <CardHeader>
                    <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle className="text-3xl font-bold">{stat.value}</CardTitle>
                    <CardDescription className="text-base font-medium">{stat.title}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How to Use Section */}
      {!scannedData && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How to Use</h2>
              <p className="text-xl text-muted-foreground">Simple steps to verify your Ayurvedic herb products</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <CardTitle>Find the QR Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Look for the unique QR code on your Ayurvedic herb product packaging
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <CardTitle>Scan or Enter Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Use your phone camera to scan the QR code or manually enter the batch ID
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <CardTitle>View Traceability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Access complete information about the herb's journey from farm to your hands
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
