
import React from 'react';
import NavBar from '@/components/NavBar';
import MapView from '@/components/MapView';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Filter, Download } from 'lucide-react';

const MapPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Windmill Map</h1>
            <p className="text-muted-foreground">Explore solar windmill installations in your area</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-4">
            <MapView />
          </div>
          
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Status Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-windmill-green mr-2"></div>
                      <span className="text-sm">Active</span>
                    </div>
                    <Badge variant="outline">4</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-windmill-orange mr-2"></div>
                      <span className="text-sm">Maintenance</span>
                    </div>
                    <Badge variant="outline">1</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-windmill-blue mr-2"></div>
                      <span className="text-sm">Planned</span>
                    </div>
                    <Badge variant="outline">1</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Quick Stats</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Capacity</p>
                    <p className="font-medium">110 MW</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Energy Generated</p>
                    <p className="font-medium">583,000 kWh</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Average Capacity</p>
                    <p className="font-medium">21.7 MW</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Legend</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-windmill-blue mr-2"></div>
                    <span>Windmill Location</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded border border-dashed border-windmill-orange mr-2"></div>
                    <span>Planned Installation</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-windmill-green/20 mr-2"></div>
                    <span>High Wind Area</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MapPage;
