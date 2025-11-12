
import React from 'react';
import NavBar from '@/components/NavBar';
import StatsCard from '@/components/StatsCard';
import WindmillCard from '@/components/WindmillCard';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, MapPin, Compass, CloudSun, CloudRainWind, Map, Route } from 'lucide-react';
import { mockWindmills, getTotalCapacity, getTotalEnergyGenerated, getActiveWindmillCount, getMaintenanceWindmillCount } from '@/data/mockData';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Solar Windmill Tracker</h1>
            <p className="text-muted-foreground">Monitor and explore renewable energy installations</p>
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            <Link to="/map">
              <Button>
                <Map className="h-4 w-4 mr-2" />
                View Map
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <StatsCard 
            title="Total Active Windmills" 
            value={getActiveWindmillCount().toString()} 
            icon={<Wind className="h-4 w-4" />}
            trend={{ value: "+2", isPositive: true }}
            description="from last month"
          />
          <StatsCard 
            title="In Maintenance" 
            value={getMaintenanceWindmillCount().toString()} 
            icon={<CloudRainWind className="h-4 w-4" />}
          />
          <StatsCard 
            title="Total Capacity" 
            value={`${getTotalCapacity()} MW`} 
            icon={<Compass className="h-4 w-4" />}
            trend={{ value: "15%", isPositive: true }}
            description="increased capacity"
          />
          <StatsCard 
            title="Energy Generated" 
            value={`${(getTotalEnergyGenerated() / 1000).toFixed(1)}M kWh`} 
            icon={<CloudSun className="h-4 w-4" />}
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg font-medium">Locations Overview</CardTitle>
                  <Link to="/map">
                    <Button variant="ghost" size="sm" className="h-8 gap-1">
                      <Route className="h-4 w-4" />
                      <span>View All</span>
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-hidden h-[350px] lg:h-[400px] rounded-lg bg-windmill-gray">
                  {/* Simplified map preview for dashboard */}
                  <div className="absolute inset-0">
                    {/* Map background */}
                    <div className="absolute" style={{ top: '30%', left: '20%' }}>
                      <div className="windmill-marker">
                        <div className="windmill-pulse"></div>
                      </div>
                    </div>
                    <div className="absolute" style={{ top: '50%', left: '50%' }}>
                      <div className="windmill-marker">
                        <div className="windmill-pulse"></div>
                      </div>
                    </div>
                    <div className="absolute" style={{ top: '20%', left: '70%' }}>
                      <div className="windmill-marker">
                        <div className="windmill-pulse"></div>
                      </div>
                    </div>
                    <div className="absolute" style={{ top: '70%', left: '30%' }}>
                      <div className="windmill-marker">
                        <div className="windmill-pulse"></div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-center bg-card/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
                      <h3 className="font-medium mb-2">Windmill Distribution</h3>
                      <p className="text-sm text-muted-foreground">
                        6 installations tracked across California
                      </p>
                      <div className="mt-3">
                        <Link to="/map">
                          <Button size="sm">
                            <MapPin className="h-3 w-3 mr-1" />
                            Explore Map
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Card className="h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Recent Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-2 border-windmill-green pl-3 py-1">
                    <p className="text-sm font-medium">Green Valley Farm</p>
                    <p className="text-xs text-muted-foreground">Maintenance completed</p>
                    <p className="text-xs text-muted-foreground mt-1">Today</p>
                  </div>
                  <div className="border-l-2 border-windmill-orange pl-3 py-1">
                    <p className="text-sm font-medium">Sunview Heights</p>
                    <p className="text-xs text-muted-foreground">Scheduled for maintenance</p>
                    <p className="text-xs text-muted-foreground mt-1">Yesterday</p>
                  </div>
                  <div className="border-l-2 border-windmill-blue pl-3 py-1">
                    <p className="text-sm font-medium">Mountain View Station</p>
                    <p className="text-xs text-muted-foreground">Planning phase started</p>
                    <p className="text-xs text-muted-foreground mt-1">May 2, 2025</p>
                  </div>
                  <div className="border-l-2 border-windmill-green pl-3 py-1">
                    <p className="text-sm font-medium">Hillside Array</p>
                    <p className="text-xs text-muted-foreground">Capacity increased by 5MW</p>
                    <p className="text-xs text-muted-foreground mt-1">Apr 29, 2025</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Windmill Installations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockWindmills.slice(0, 3).map((windmill) => (
              <WindmillCard key={windmill.id} windmill={windmill} />
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button variant="outline">View All Installations</Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
