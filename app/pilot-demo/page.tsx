"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { InteractiveMap } from "@/components/interactive-map"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, FlaskConical, Package, QrCode, Calendar, Thermometer, Leaf, User, Building, Award } from "lucide-react"
import { Footer } from "@/components/footer"

export default function PilotDemoPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showQRResult, setShowQRResult] = useState(false)

  const demoSteps = [
    {
      id: 1,
      title: "Geo-Tagged Harvest",
      icon: MapPin,
      description: "Farmer Ramesh Sharma collects Ashwagandha in Neemuch, MP",
      details: {
        location: "Neemuch, Madhya Pradesh",
        coordinates: "23.4567°N, 77.1234°E",
        farmer: "Ramesh Sharma",
        date: "2025-09-01",
        conditions: "Sunny, 32°C, 65% humidity",
        quantity: "50 kg",
      },
    },
    {
      id: 2,
      title: "Lab Testing",
      icon: FlaskConical,
      description: "Comprehensive quality analysis at Central Herbal Testing Lab",
      details: {
        lab: "Central Herbal Testing Lab, Bhopal",
        date: "2025-09-03",
        moisture: "9.8%",
        pesticides: "Below Detection Limit",
        heavyMetals: "Within WHO limits",
        dnaBarcode: "Verified - Withania somnifera",
      },
    },
    {
      id: 3,
      title: "Processing",
      icon: Building,
      description: "Professional processing at certified Ayurvedic facility",
      details: {
        facility: "Ayush Herbal Processing Unit, Indore",
        date: "2025-09-02",
        method: "Traditional drying & grinding",
        temperature: "40°C controlled drying",
        duration: "48 hours",
        yield: "42 kg processed powder",
      },
    },
    {
      id: 4,
      title: "Packaging & QR",
      icon: Package,
      description: "Smart labeling with unique blockchain-verified QR code",
      details: {
        batchId: "BATCH-ASHWA-20250905-001",
        packages: "84 units (500g each)",
        qrGenerated: "2025-09-05",
        smartContract: "Verified",
        compliance: "AYUSH approved",
      },
    },
  ]

  const mockBatchData = {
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
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Pilot Demo: Ashwagandha Traceability
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Follow a real batch of Ashwagandha from harvest to consumer through our complete blockchain traceability
              system.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Demo Steps */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">Interactive Demo Journey</h2>
            <Progress value={(currentStep / demoSteps.length) * 100} className="max-w-2xl mx-auto" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step Navigation */}
            <div className="space-y-4">
              {demoSteps.map((step) => (
                <Button
                  key={step.id}
                  variant={currentStep === step.id ? "default" : "outline"}
                  className="w-full justify-start h-auto p-4"
                  onClick={() => setCurrentStep(step.id)}
                >
                  <step.icon className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">{step.title}</div>
                    <div className="text-sm opacity-70">{step.description}</div>
                  </div>
                </Button>
              ))}
            </div>

            {/* Step Details */}
            <div className="lg:col-span-2">
              {demoSteps.map(
                (step) =>
                  currentStep === step.id && (
                    <Card key={step.id} className="border-border">
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <step.icon className="h-8 w-8 text-primary" />
                          <div>
                            <CardTitle className="text-2xl">{step.title}</CardTitle>
                            <CardDescription className="text-base">{step.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {step.id === 1 && (
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span className="font-medium">Location:</span>
                                <span>{step.details.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4 text-primary" />
                                <span className="font-medium">Farmer:</span>
                                <span>{step.details.farmer}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-primary" />
                                <span className="font-medium">Date:</span>
                                <span>{step.details.date}</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <Thermometer className="h-4 w-4 text-orange-500" />
                                <span className="font-medium">Conditions:</span>
                                <span>{step.details.conditions}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Leaf className="h-4 w-4 text-primary" />
                                <span className="font-medium">Quantity:</span>
                                <span>{step.details.quantity}</span>
                              </div>
                              <Badge variant="secondary">GPS Verified</Badge>
                            </div>
                          </div>
                        )}

                        {step.id === 2 && (
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <Building className="h-4 w-4 text-primary" />
                                <span className="font-medium">Lab:</span>
                                <span className="text-sm">{step.details.lab}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-primary" />
                                <span className="font-medium">Date:</span>
                                <span>{step.details.date}</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span>Moisture:</span>
                                <Badge variant="secondary">{step.details.moisture}</Badge>
                              </div>
                              <div className="flex justify-between">
                                <span>Pesticides:</span>
                                <Badge variant="secondary">{step.details.pesticides}</Badge>
                              </div>
                              <div className="flex justify-between">
                                <span>DNA Barcode:</span>
                                <Badge variant="secondary">{step.details.dnaBarcode}</Badge>
                              </div>
                            </div>
                          </div>
                        )}

                        {step.id === 3 && (
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <Building className="h-4 w-4 text-primary" />
                                <span className="font-medium">Facility:</span>
                                <span className="text-sm">{step.details.facility}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-primary" />
                                <span className="font-medium">Date:</span>
                                <span>{step.details.date}</span>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span>Method:</span>
                                <span className="text-sm">{step.details.method}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Yield:</span>
                                <Badge variant="secondary">{step.details.yield}</Badge>
                              </div>
                            </div>
                          </div>
                        )}

                        {step.id === 4 && (
                          <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                  <Package className="h-4 w-4 text-primary" />
                                  <span className="font-medium">Batch ID:</span>
                                  <span className="font-mono text-sm">{step.details.batchId}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <QrCode className="h-4 w-4 text-primary" />
                                  <span className="font-medium">Packages:</span>
                                  <span>{step.details.packages}</span>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <Badge variant="secondary">Smart Contract Verified</Badge>
                                <Badge variant="secondary">AYUSH Approved</Badge>
                              </div>
                            </div>

                            <div className="text-center">
                              <Button onClick={() => setShowQRResult(true)} className="bg-primary hover:bg-primary/90">
                                <QrCode className="h-4 w-4 mr-2" />
                                Simulate QR Code Scan
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Geo-Tagged Collection Points</h2>
            <p className="text-xl text-muted-foreground">
              Explore the exact locations where our herbs are collected with GPS precision
            </p>
          </div>
          <InteractiveMap />
        </div>
      </section>

      {/* QR Scan Result Modal */}
      {showQRResult && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">QR Scan Result</CardTitle>
                <Button variant="ghost" onClick={() => setShowQRResult(false)}>
                  ×
                </Button>
              </div>
              <CardDescription>Complete provenance data for batch {mockBatchData.batch_id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <Leaf className="h-5 w-5 mr-2 text-primary" />
                  Product Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Species:</span>
                    <p>{mockBatchData.species}</p>
                  </div>
                  <div>
                    <span className="font-medium">Batch ID:</span>
                    <p className="font-mono">{mockBatchData.batch_id}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <User className="h-5 w-5 mr-2 text-primary" />
                  Collector Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Farmer:</span>
                    <p>{mockBatchData.collector.name}</p>
                  </div>
                  <div>
                    <span className="font-medium">Location:</span>
                    <p>{mockBatchData.collector.location}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <FlaskConical className="h-5 w-5 mr-2 text-primary" />
                  Lab Test Results
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Moisture:</span>
                    <Badge variant="secondary">{mockBatchData.lab_test.results.moisture}</Badge>
                  </div>
                  <div>
                    <span className="font-medium">Pesticides:</span>
                    <Badge variant="secondary">{mockBatchData.lab_test.results.pesticide_residue}</Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center">
                  <Award className="h-5 w-5 mr-2 text-primary" />
                  Compliance Certificates
                </h3>
                <div className="flex space-x-2">
                  <Badge variant="secondary">{mockBatchData.compliance.geo_fencing}</Badge>
                  <Badge variant="secondary">{mockBatchData.compliance.sustainability_certificate}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Footer />
    </main>
  )
}
