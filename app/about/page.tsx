import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Users, Shield, Globe, Award, Heart } from "lucide-react"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  const challenges = [
    {
      icon: Shield,
      title: "Mislabeling & Adulteration",
      description: "Up to 30% of herbal products in the market contain incorrect or adulterated ingredients",
    },
    {
      icon: Globe,
      title: "Fragmented Supply Chains",
      description: "Complex networks with multiple intermediaries make tracking origins nearly impossible",
    },
    {
      icon: Users,
      title: "Lack of Farmer Recognition",
      description: "Traditional farmers receive minimal compensation despite being the foundation of the industry",
    },
  ]

  const solutions = [
    {
      icon: Leaf,
      title: "Blockchain Transparency",
      description: "Immutable records of every transaction and process in the supply chain",
    },
    {
      icon: Award,
      title: "IoT Integration",
      description: "Real-time data capture from sensors monitoring environmental conditions",
    },
    {
      icon: Heart,
      title: "Sustainable Practices",
      description: "Promoting eco-friendly farming and fair compensation for farmers",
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
              Revolutionizing Ayurvedic Herb Traceability
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              We're bridging the gap between ancient wisdom and modern technology to ensure the authenticity,
              sustainability, and transparency of Ayurvedic herbs from farm to consumer.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                To create a transparent, sustainable, and trustworthy ecosystem for Ayurvedic herbs by leveraging
                blockchain technology, IoT sensors, and geo-tagging to track every herb from its natural habitat to the
                consumer's hands.
              </p>
              <p className="text-lg text-muted-foreground">
                We believe that consumers have the right to know the true origin of their herbal products, farmers
                deserve fair compensation for their sustainable practices, and the ancient science of Ayurveda deserves
                protection from adulteration and mislabeling.
              </p>
            </div>
            <div className="relative">
              <img
                src="/ayurvedic-herbs-being-harvested-by-farmers-in-trad.jpg"
                alt="Farmers harvesting Ayurvedic herbs"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">The Challenges We Address</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Ayurvedic herb industry faces significant challenges that compromise quality and trust
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <Card key={index} className="border-border">
                <CardHeader>
                  <challenge.icon className="h-12 w-12 text-destructive mb-4" />
                  <CardTitle className="text-xl">{challenge.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{challenge.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Technology Solutions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Combining blockchain, IoT, and traditional knowledge to create a comprehensive traceability system
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="border-border">
                <CardHeader>
                  <solution.icon className="h-12 w-12 text-primary mb-4" />
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Developed at AIIA</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              This project is developed at the All India Institute of Ayurveda (AIIA), combining traditional Ayurvedic
              knowledge with cutting-edge technology to preserve and protect our herbal heritage.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="text-center">
                <img
                  src="/all-india-institute-of-ayurveda-building.jpg"
                  alt="AIIA Building"
                  className="mx-auto rounded-lg mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">All India Institute of Ayurveda</h3>
                <p className="text-muted-foreground">
                  A premier institute dedicated to advancing Ayurvedic education, research, and healthcare through
                  innovative approaches that honor traditional wisdom while embracing modern technology.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
