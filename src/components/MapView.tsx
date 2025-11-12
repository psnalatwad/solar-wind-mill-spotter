
import React, { useState } from 'react';
import { MapPin, Wind } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Location {
  id: string;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  capacity: number;
  status: 'active' | 'maintenance' | 'planned';
  lastUpdated: string;
}

const MapView = () => {
  // Mock selected location for demonstration
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  
  return (
    <div className="relative w-full h-[80vh] bg-windmill-gray rounded-lg overflow-hidden">
      {/* Mock map content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <Wind className="h-20 w-20 mx-auto text-windmill-blue animate-spin-slow" />
          <div className="mt-4 text-lg text-muted-foreground">
            Map Loading...
            <p className="text-sm mt-2">
              (In a real implementation, this would be integrated with Mapbox, Google Maps, or another mapping service)
            </p>
          </div>
        </div>
      </div>
      
      {/* Controls overlay */}
      <div className="absolute top-4 left-4 z-10">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="planned">Planned</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      {/* Mock Points */}
      <div className="absolute" style={{ top: '40%', left: '30%' }}>
        <div className="windmill-marker">
          <div className="windmill-pulse"></div>
        </div>
      </div>
      <div className="absolute" style={{ top: '60%', left: '50%' }}>
        <div className="windmill-marker">
          <div className="windmill-pulse"></div>
        </div>
      </div>
      <div className="absolute" style={{ top: '30%', left: '70%' }}>
        <div className="windmill-marker">
          <div className="windmill-pulse"></div>
        </div>
      </div>
      
      {/* Location info card */}
      <div className="absolute bottom-4 left-4 right-4 lg:left-auto lg:right-4 lg:max-w-md z-10">
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">Windmill Farm #123</h3>
                <div className="flex items-center mt-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3 mr-1" />
                  <span>Green Valley, CA</span>
                </div>
              </div>
              <Badge className="bg-windmill-green text-white">Active</Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-muted-foreground">Capacity</p>
                <p className="font-medium">25 MW</p>
              </div>
              <div>
                <p className="text-muted-foreground">Installation Date</p>
                <p className="font-medium">Apr 2023</p>
              </div>
              <div>
                <p className="text-muted-foreground">Energy Generated</p>
                <p className="font-medium">120,000 kWh</p>
              </div>
              <div>
                <p className="text-muted-foreground">Coordinates</p>
                <p className="font-medium">34.0522, -118.2437</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MapView;
