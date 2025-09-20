import { Navigation } from "@/components/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { HarvestChart } from "@/components/harvest-chart"
import { QualityMetricsChart } from "@/components/quality-metrics-chart"
import { SustainabilityChart } from "@/components/sustainability-chart"
import { RecentBatches } from "@/components/recent-batches"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, Filter } from "lucide-react"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <Navigation />

      {/* Header */}
      <section className="py-12 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Real-time insights into harvest volumes, quality metrics, and compliance reporting
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Stats Overview */}
          <DashboardStats />

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            <HarvestChart />
            <QualityMetricsChart />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <SustainabilityChart />
            </div>
            <div className="lg:col-span-2">
              <RecentBatches />
            </div>
          </div>

          {/* Compliance Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
              <CardDescription>AYUSH and regulatory compliance status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-600 mb-2">99.8%</div>
                  <p className="text-sm text-green-700">AYUSH Compliance</p>
                  <p className="text-xs text-green-600 mt-1">All requirements met</p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600 mb-2">100%</div>
                  <p className="text-sm text-blue-700">Geo-fencing Valid</p>
                  <p className="text-xs text-blue-600 mt-1">All collections verified</p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-2xl font-bold text-purple-600 mb-2">98.5%</div>
                  <p className="text-sm text-purple-700">Quality Standards</p>
                  <p className="text-xs text-purple-600 mt-1">Above industry average</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download Compliance Report (PDF)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Blockchain network and system status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Blockchain Network</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">IoT Sensors</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">1,234 Active</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Endpoints</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">All Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Data Sync</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-yellow-600">2 min delay</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>System performance and usage statistics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Transaction Throughput</span>
                  <span className="text-sm font-medium">1,247 TPS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Response Time</span>
                  <span className="text-sm font-medium">0.8s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Data Storage Used</span>
                  <span className="text-sm font-medium">2.4 TB / 10 TB</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Users (24h)</span>
                  <span className="text-sm font-medium">3,456</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
