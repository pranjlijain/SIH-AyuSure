"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Thermometer, Droplets, Calendar } from "lucide-react"

interface LocationData {
  id: string
  name: string
  coordinates: { lat: number; lng: number }
  farmer: string
  herb: string
  conditions: {
    temperature: string
    humidity: string
    date: string
  }
}

export function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null)

  const locations: LocationData[] = [
    {
      id: "1",
      name: "Neemuch, Madhya Pradesh",
      coordinates: { lat: 23.4567, lng: 77.1234 },
      farmer: "Ramesh Sharma",
      herb: "Ashwagandha",
      conditions: {
        temperature: "32°C",
        humidity: "65%",
        date: "2025-09-01",
      },
    },
    {
      id: "2",
      name: "Udaipur, Rajasthan",
      coordinates: { lat: 24.5854, lng: 73.7125 },
      farmer: "Priya Patel",
      herb: "Brahmi",
      conditions: {
        temperature: "29°C",
        humidity: "58%",
        date: "2025-09-02",
      },
    },
  ]

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Map Placeholder */}
      <div className="relative bg-muted rounded-lg overflow-hidden">
        <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Interactive Collection Map</h3>
            <p className="text-muted-foreground">Click on locations to view collection details</p>
          </div>
        </div>

        {/* Location Markers */}
        <div className="absolute inset-0">
          {locations.map((location, index) => (
            <button
              key={location.id}
              className="absolute w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg hover:scale-125 transition-transform"
              style={{
                left: `${30 + index * 40}%`,
                top: `${40 + index * 20}%`,
              }}
              onClick={() => setSelectedLocation(location)}
            />
          ))}
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Collection Locations</h3>
        {selectedLocation ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{selectedLocation.name}</span>
              </CardTitle>
              <CardDescription>
                Farmer: {selectedLocation.farmer} | Herb: {selectedLocation.herb}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">{selectedLocation.conditions.temperature}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">{selectedLocation.conditions.humidity}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-sm">Collected: {selectedLocation.conditions.date}</span>
              </div>
              <Badge variant="secondary">GPS Verified</Badge>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
              Select a location on the map to view collection details
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
