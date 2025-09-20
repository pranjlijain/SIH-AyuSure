import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Download } from "lucide-react"

const recentBatches = [
  {
    id: "BATCH-ASHWA-20250905-001",
    herb: "Ashwagandha",
    farmer: "Ramesh Sharma",
    location: "Neemuch, MP",
    date: "2025-09-05",
    status: "Verified",
    quality: "98.5%",
  },
  {
    id: "BATCH-BRAHMI-20250910-002",
    herb: "Brahmi",
    farmer: "Priya Patel",
    location: "Udaipur, RJ",
    date: "2025-09-10",
    status: "Processing",
    quality: "97.8%",
  },
  {
    id: "BATCH-TULSI-20250912-003",
    herb: "Tulsi",
    farmer: "Amit Kumar",
    location: "Lucknow, UP",
    date: "2025-09-12",
    status: "Testing",
    quality: "99.1%",
  },
  {
    id: "BATCH-NEEM-20250914-004",
    herb: "Neem",
    farmer: "Sunita Devi",
    location: "Jaipur, RJ",
    date: "2025-09-14",
    status: "Verified",
    quality: "98.9%",
  },
  {
    id: "BATCH-AMLA-20250915-005",
    herb: "Amla",
    farmer: "Rajesh Singh",
    location: "Kanpur, UP",
    date: "2025-09-15",
    status: "Packaging",
    quality: "99.3%",
  },
]

export function RecentBatches() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Verified":
        return "bg-green-100 text-green-800 border-green-200"
      case "Processing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Testing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Packaging":
        return "bg-purple-100 text-purple-800 border-purple-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Batches</CardTitle>
        <CardDescription>Latest herb batches processed through the system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentBatches.map((batch) => (
            <div key={batch.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="font-semibold">{batch.herb}</h4>
                  <Badge className={getStatusColor(batch.status)}>{batch.status}</Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
                  <span>ID: {batch.id}</span>
                  <span>Farmer: {batch.farmer}</span>
                  <span>Location: {batch.location}</span>
                  <span>Quality: {batch.quality}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Date: {batch.date}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Report
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
