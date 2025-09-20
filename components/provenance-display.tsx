"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Leaf,
  User,
  MapPin,
  FlaskConical,
  Building,
  Award,
  Calendar,
  Thermometer,
  Shield,
  Download,
  Share,
} from "lucide-react"

interface ProvenanceData {
  batch_id: string
  species: string
  collector: {
    id: string
    name: string
    location: string
    coordinates: { lat: number; lng: number }
  }
  collection_event: {
    date: string
    condition: string
    moisture: string
  }
  processing_step: {
    facility: string
    date: string
    method: string
  }
  lab_test: {
    lab: string
    date: string
    results: {
      moisture: string
      pesticide_residue: string
      DNA_barcode: string
    }
  }
  compliance: {
    geo_fencing: string
    sustainability_certificate: string
  }
}

interface ProvenanceDisplayProps {
  data: ProvenanceData
  onClose: () => void
}

export function ProvenanceDisplay({ data, onClose }: ProvenanceDisplayProps) {
  const handleDownloadReport = () => {
    // Simulate PDF download
    const element = document.createElement("a")
    const file = new Blob(
      [
        `Traceability Report\n\nBatch ID: ${data.batch_id}\nSpecies: ${data.species}\nFarmer: ${data.collector.name}\nLocation: ${data.collector.location}\n\nThis is a simulated PDF download.`,
      ],
      { type: "text/plain" },
    )
    element.href = URL.createObjectURL(file)
    element.download = `traceability-report-${data.batch_id}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Traceability Report - ${data.species}`,
        text: `Check out the complete traceability information for this ${data.species} batch`,
        url: window.location.href,
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Leaf className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="text-2xl">{data.species}</CardTitle>
                <CardDescription className="text-base">Batch ID: {data.batch_id}</CardDescription>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleDownloadReport} variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
              <Button onClick={handleShare} variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button onClick={onClose} variant="ghost" size="sm">
                ×
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Collector Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-primary" />
              <span>Collector Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Farmer Name</p>
                <p className="font-semibold">{data.collector.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Farmer ID</p>
                <p className="font-mono text-sm">{data.collector.id}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Location</p>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{data.collector.location}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                GPS: {data.collector.coordinates.lat}°N, {data.collector.coordinates.lng}°E
              </p>
            </div>
            <div className="bg-muted/50 p-3 rounded-lg">
              <div className="w-full h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Interactive Map View</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Collection Event */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Collection Event</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Collection Date</p>
                <p className="font-semibold">{data.collection_event.date}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Initial Moisture</p>
                <Badge variant="secondary">{data.collection_event.moisture}</Badge>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Environmental Conditions</p>
              <div className="flex items-center space-x-2">
                <Thermometer className="h-4 w-4 text-orange-500" />
                <span>{data.collection_event.condition}</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <Badge variant="outline">GPS Verified</Badge>
              <Badge variant="outline">Geo-fenced</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Processing Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-primary" />
              <span>Processing Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Processing Facility</p>
              <p className="font-semibold">{data.processing_step.facility}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Processing Date</p>
                <p>{data.processing_step.date}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Method</p>
                <p>{data.processing_step.method}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Badge variant="outline">Certified Facility</Badge>
              <Badge variant="outline">Traditional Methods</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Lab Test Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FlaskConical className="h-5 w-5 text-primary" />
              <span>Lab Test Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Testing Laboratory</p>
              <p className="font-semibold">{data.lab_test.lab}</p>
              <p className="text-sm text-muted-foreground">Test Date: {data.lab_test.date}</p>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Moisture Content</span>
                <Badge variant="secondary">{data.lab_test.results.moisture}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Pesticide Residue</span>
                <Badge variant="secondary">{data.lab_test.results.pesticide_residue}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">DNA Barcode</span>
                <Badge variant="secondary">{data.lab_test.results.DNA_barcode}</Badge>
              </div>
            </div>
            <div className="flex space-x-2">
              <Badge variant="outline" className="text-green-600 border-green-600">
                All Tests Passed
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Certificates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-primary" />
            <span>Compliance & Certificates</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-semibold">Geo-fencing Compliance</p>
                <p className="text-sm text-muted-foreground">Collection within approved boundaries</p>
                <Badge variant="secondary" className="mt-1">
                  {data.compliance.geo_fencing}
                </Badge>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Leaf className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-semibold">Sustainability Certificate</p>
                <p className="text-sm text-muted-foreground">Verified sustainable farming practices</p>
                <Badge variant="secondary" className="mt-1">
                  {data.compliance.sustainability_certificate}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Verification */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <p className="font-semibold text-lg">Blockchain Verified</p>
              <p className="text-sm text-muted-foreground">
                This information is cryptographically secured and immutable on the blockchain. Transaction hash:
                0x1a2b3c4d...
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
