"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { ProvenanceDisplay } from "@/components/provenance-display"
import { Card, CardContent } from "@/components/ui/card"
import { Footer } from "@/components/footer"

// Mock API function (same as in scan page)
const fetchBatchData = async (batchId: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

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
  }

  return mockData[batchId as keyof typeof mockData] || null
}

export default function BatchPage() {
  const params = useParams()
  const batchId = params.batchId as string
  const [batchData, setBatchData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadBatchData = async () => {
      try {
        const data = await fetchBatchData(batchId)
        if (data) {
          setBatchData(data)
        } else {
          setError("Batch not found")
        }
      } catch (err) {
        setError("Failed to load batch data")
      } finally {
        setLoading(false)
      }
    }

    if (batchId) {
      loadBatchData()
    }
  }, [batchId])

  const handleClose = () => {
    window.history.back()
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading batch information...</p>
            </div>
          )}

          {error && (
            <Card className="max-w-md mx-auto border-destructive/20 bg-destructive/5">
              <CardContent className="p-6 text-center">
                <p className="text-destructive font-medium">{error}</p>
              </CardContent>
            </Card>
          )}

          {batchData && <ProvenanceDisplay data={batchData} onClose={handleClose} />}
        </div>
      </section>

      <Footer />
    </main>
  )
}
