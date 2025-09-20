import { Navigation } from "@/components/navigation"
import { TimelineStep } from "@/components/timeline-step"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, FlaskConical, Package, QrCode, CheckCircle } from "lucide-react"
import { Footer } from "@/components/footer"

export default function HowItWorksPage() {
  const steps = [
    {
      step: 1,
      title: "Collection Event",
      description:
        "Farmers collect herbs with GPS coordinates, environmental data, and timestamps recorded on blockchain. IoT sensors capture soil conditions, weather, and moisture levels.",
      icon: <MapPin className="h-6 w-6" />,
    },
    {
      step: 2,
      title: "Processing Step",
      description:
        "Herbs undergo processing at certified facilities. Each step including drying, grinding, and preparation is recorded with facility details, methods used, and quality parameters.",
      icon: <FlaskConical className="h-6 w-6" />,
    },
    {
      step: 3,
      title: "Quality Testing",
      description:
        "Comprehensive lab testing for moisture content, pesticide residue, heavy metals, and DNA barcoding. All results are cryptographically signed and stored on blockchain.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      step: 4,
      title: "Packaging & QR Label",
      description:
        "Each batch receives a unique QR code containing the complete provenance data. Smart contracts ensure only verified batches receive QR codes for consumer access.",
      icon: <Package className="h-6 w-6" />,
    },
    {
      step: 5,
      title: "Consumer Scan",
      description:
        "Consumers scan QR codes to access complete traceability information including farm location, processing details, lab results, and sustainability certificates.",
      icon: <QrCode className="h-6 w-6" />,
    },
  ]

  const technologies = [
    {
      title: "Permissioned Blockchain",
      description: "Hyperledger Fabric ensures data integrity and controlled access",
      features: ["Immutable records", "Smart contracts", "Multi-party consensus"],
    },
    {
      title: "IoT & GPS Integration",
      description: "Real-time data capture from field to facility",
      features: ["Environmental sensors", "GPS coordinates", "Automated data sync"],
    },
    {
      title: "Mobile Applications",
      description: "User-friendly interfaces for all stakeholders",
      features: ["Offline capability", "SMS integration", "Multi-language support"],
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              How Our Traceability System Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Follow the complete journey of Ayurvedic herbs from collection to consumer through our blockchain-powered
              traceability system.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Step-by-Step Process</h2>
            <p className="text-xl text-muted-foreground">
              Each step is recorded immutably on the blockchain, creating an unbreakable chain of trust
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <TimelineStep
                key={step.step}
                step={step.step}
                title={step.title}
                description={step.description}
                icon={step.icon}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Technology Stack</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform combines cutting-edge technologies to ensure reliability, scalability, and accessibility
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <Card key={index} className="border-border">
                <CardHeader>
                  <CardTitle className="text-xl">{tech.title}</CardTitle>
                  <CardDescription className="text-base">{tech.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tech.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Contracts Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Smart Contract Enforcement</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our smart contracts automatically enforce compliance rules and quality standards, ensuring that only
                authentic, properly sourced herbs enter the supply chain.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Geo-fencing Rules</h3>
                    <p className="text-muted-foreground text-sm">Ensures herbs are collected from approved regions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Seasonal Restrictions</h3>
                    <p className="text-muted-foreground text-sm">Validates collection timing for optimal potency</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Quality Validations</h3>
                    <p className="text-muted-foreground text-sm">
                      Automated checks for moisture, pesticides, and purity
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/blockchain-network-diagram-with-smart-contracts.jpg"
                alt="Smart Contract Network"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
