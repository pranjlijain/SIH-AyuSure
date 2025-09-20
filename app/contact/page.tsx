import { Navigation } from "@/components/navigation"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Mail, Phone, Clock, Users, Building, Award } from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["All India Institute of Ayurveda", "Gautam Nagar, New Delhi - 110049", "India"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@ayurtrace.org", "support@ayurtrace.org", "research@ayurtrace.org"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 11 2345 6789", "+91 11 2345 6790", "Fax: +91 11 2345 6791"],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 1:00 PM", "Sunday: Closed"],
    },
  ]

  const teamMembers = [
    {
      name: "Harshita Midha",
      role: "Project Leader",
      department: "CSE AI",
      email: "harshita2605.beai24@chitkara.edu.in",
    },
    {
      name: "Manvi Khanna",
      role: "Blockchain",
      department: "CSE AI",
      email: "manvi2615.beai24@chitkara.edu.in",
    },
    {
      name: "Pranjli Jain",
      role: "Teachnical support ",
      department: "CSE AI",
      email: "pranjli3308.beai24@chitkara.edu.in",
    },
    {
      name: "Rubal",
      role: "Backend and interactive",
      department: "CSE AI",
      email: "rubal2633.beai24@chitkara.edu.in",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Get in touch with our team to learn more about blockchain-based Ayurvedic herb traceability or to explore
              partnership opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact Information</h2>
            <p className="text-xl text-muted-foreground">Multiple ways to reach us</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center border-border">
                <CardHeader>
                  <info.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-xl">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AIIA Information */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">All India Institute of Ayurveda</h2>
              <p className="text-lg text-muted-foreground mb-6">
                AIIA is a premier institute under the Ministry of AYUSH, Government of India, dedicated to advancing
                Ayurvedic education, research, and healthcare through innovative approaches that honor traditional
                wisdom while embracing modern technology.
              </p>

              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Building className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">2016</div>
                  <p className="text-sm text-muted-foreground">Established</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">500+</div>
                  <p className="text-sm text-muted-foreground">Students</p>
                </div>
                <div className="text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">50+</div>
                  <p className="text-sm text-muted-foreground">Research Projects</p>
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-3">Our Mission</h3>
                <p className="text-muted-foreground">
                  To promote excellence in Ayurvedic education, research, and patient care while preserving traditional
                  knowledge and integrating modern scientific approaches for the benefit of humanity.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/all-india-institute-of-ayurveda-building.jpg"
                alt="All India Institute of Ayurveda Building"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Project Team</h2>
            <p className="text-xl text-muted-foreground">Meet the team behind AyurTrace</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center border-border">
                <CardHeader>
                  <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-base font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{member.department}</p>
                  <p className="text-sm text-primary">{member.email}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Visit Us</h2>
            <p className="text-xl text-muted-foreground">Find us at the All India Institute of Ayurveda campus</p>
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground">
                    All India Institute of Ayurveda
                    <br />
                    Gautam Nagar, New Delhi - 110049
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
