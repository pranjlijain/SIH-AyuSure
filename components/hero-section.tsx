import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, MapPin, Leaf } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/serene-ayurvedic-herb-garden-with-farmers-harvesti.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
            Blockchain-based Botanical Traceability for <span className="text-secondary">Ayurvedic Herbs</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto text-pretty">
            Ensuring authenticity, sustainability, and transparency from geo-tagged collection to your doorstep through
            cutting-edge blockchain technology.
          </p>

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Shield className="h-8 w-8 text-red-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Problem</h3>
              <p className="text-gray-300 text-sm">
                Mislabeling, adulteration, and lack of transparency in herb supply chains
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <MapPin className="h-8 w-8 text-yellow-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Technology</h3>
              <p className="text-gray-300 text-sm">Blockchain + IoT + GPS geo-tagging for complete traceability</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <Leaf className="h-8 w-8 text-secondary mb-3 mx-auto" />
              <h3 className="font-semibold text-white mb-2">Solution</h3>
              <p className="text-gray-300 text-sm">Verified authenticity and sustainable sourcing practices</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/pilot-demo">
                View Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <Link href="/scan">Scan Product QR</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
