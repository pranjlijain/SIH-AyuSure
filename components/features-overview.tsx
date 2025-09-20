import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, MapPin, Smartphone, BarChart3, Leaf, Users } from "lucide-react"

export function FeaturesOverview() {
  const features = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Immutable records using Hyperledger Fabric ensuring data integrity and transparency",
    },
    {
      icon: MapPin,
      title: "Geo-Tagged Collection",
      description: "GPS coordinates and environmental data captured at the source with IoT sensors",
    },
    {
      icon: Smartphone,
      title: "QR Code Scanning",
      description: "Instant access to complete herb provenance through simple QR code scanning",
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Live dashboard with harvest volumes, quality metrics, and compliance reporting",
    },
    {
      icon: Leaf,
      title: "Sustainability Tracking",
      description: "Monitor environmental impact and sustainable farming practices",
    },
    {
      icon: Users,
      title: "Stakeholder Portal",
      description: "Dedicated interfaces for farmers, processors, distributors, and consumers",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Traceability Solution</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From seed to shelf, our blockchain-powered platform ensures every Ayurvedic herb is tracked, verified, and
            authenticated throughout its journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
