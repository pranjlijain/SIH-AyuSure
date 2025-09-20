import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, MapPin, Smartphone, BarChart3, Users, Database, Wifi, FileText, Zap, Globe, Lock } from "lucide-react"
import { Footer } from "@/components/footer"

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: Shield,
      title: "Permissioned Blockchain Network",
      description: "Built on Hyperledger Fabric/Corda for enterprise-grade security and scalability",
      details: [
        "Immutable transaction records",
        "Multi-party consensus mechanism",
        "Role-based access control",
        "Cryptographic data integrity",
      ],
      category: "Blockchain",
    },
    {
      icon: MapPin,
      title: "Geo-Tagged Data Capture",
      description: "IoT sensors and GPS integration for precise location and environmental tracking",
      details: [
        "Real-time GPS coordinates",
        "Environmental sensor data",
        "SMS-over-blockchain sync",
        "Offline data collection",
      ],
      category: "IoT",
    },
    {
      icon: Zap,
      title: "Smart Contracts",
      description: "Automated enforcement of compliance rules and quality standards",
      details: [
        "Geo-fencing validation",
        "Seasonal collection rules",
        "Species-specific limits",
        "Quality threshold checks",
      ],
      category: "Automation",
    },
    {
      icon: Smartphone,
      title: "Smart Labeling & Consumer Portal",
      description: "Unique QR codes providing instant access to complete provenance data",
      details: [
        "Batch-specific QR codes",
        "Web-based scanning",
        "Mobile-optimized interface",
        "Multi-language support",
      ],
      category: "Consumer",
    },
    {
      icon: Database,
      title: "ERP/Quality System Integration",
      description: "Seamless integration with existing enterprise systems via RESTful APIs",
      details: ["FHIR-style metadata", "Real-time data sync", "Legacy system compatibility", "Custom API endpoints"],
      category: "Integration",
    },
    {
      icon: Wifi,
      title: "Low-Bandwidth Rural Mobile App",
      description: "Designed for rural areas with limited connectivity and offline capabilities",
      details: ["Offline data capture", "SMS synchronization", "Low-data usage design", "Multi-device support"],
      category: "Mobile",
    },
    {
      icon: FileText,
      title: "Automated Compliance Reporting",
      description: "Generate reports aligned with AYUSH and international regulatory requirements",
      details: [
        "AYUSH compliance reports",
        "Sustainability certificates",
        "Audit trail generation",
        "Regulatory submissions",
      ],
      category: "Compliance",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics Dashboard",
      description: "Comprehensive insights into supply chain performance and sustainability metrics",
      details: ["Harvest volume tracking", "Quality trend analysis", "Sustainability scoring", "Performance KPIs"],
      category: "Analytics",
    },
  ]

  const qualityValidations = [
    { name: "Moisture Content", threshold: "< 12%", method: "Gravimetric analysis" },
    { name: "Pesticide Residue", threshold: "Below detection limit", method: "LC-MS/MS" },
    { name: "Heavy Metals", threshold: "WHO limits", method: "ICP-MS" },
    { name: "DNA Barcoding", threshold: "Species verification", method: "PCR sequencing" },
    { name: "Microbial Load", threshold: "Pharmacopoeia standards", method: "Culture methods" },
    { name: "Active Compounds", threshold: "Monograph specs", method: "HPLC/UPLC" },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Comprehensive Feature Set
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our blockchain-based traceability platform combines cutting-edge technology with practical solutions for
              the Ayurvedic herb industry.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Core Platform Features</h2>
            <p className="text-xl text-muted-foreground">
              Enterprise-grade capabilities designed for the unique needs of herbal supply chains
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <feature.icon className="h-12 w-12 text-primary" />
                    <Badge variant="secondary">{feature.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-sm text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Validations */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Quality Validation Parameters</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive testing protocols ensure herb quality and safety standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityValidations.map((validation, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{validation.name}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Threshold:</span>
                      <Badge variant="outline">{validation.threshold}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Method:</span>
                      <span className="text-sm font-medium">{validation.method}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Security & Compliance</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform meets the highest standards for data security, regulatory compliance, and industry best
                practices.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <Lock className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Data Encryption</h3>
                  <p className="text-sm text-muted-foreground">End-to-end encryption for all data transmission</p>
                </div>
                <div className="text-center">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">AYUSH Compliant</h3>
                  <p className="text-sm text-muted-foreground">Aligned with regulatory requirements</p>
                </div>
                <div className="text-center">
                  <Globe className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Global Standards</h3>
                  <p className="text-sm text-muted-foreground">WHO and international quality guidelines</p>
                </div>
                <div className="text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Access Control</h3>
                  <p className="text-sm text-muted-foreground">Role-based permissions and audit trails</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="/placeholder.svg?key=security" alt="Security and Compliance" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
