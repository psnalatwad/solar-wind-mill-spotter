
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, MapPin, Compass } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

interface WindmillCardProps {
  windmill: {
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
  };
}

const WindmillCard = ({ windmill }: WindmillCardProps) => {
  const statusColors = {
    active: 'bg-windmill-green text-white',
    maintenance: 'bg-windmill-orange text-white',
    planned: 'bg-windmill-blue text-white'
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow duration-300">
      <CardHeader className="p-4 pb-2 border-b">
        <div className="flex justify-between items-center">
          <CardTitle className="text-base font-medium">
            {windmill.name}
          </CardTitle>
          <Badge className={statusColors[windmill.status]}>
            {windmill.status.charAt(0).toUpperCase() + windmill.status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-3 space-y-3">
        <div className="flex items-center text-sm">
          <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
          <span>{windmill.location}</span>
        </div>
        <div className="flex items-center text-sm">
          <Wind className="h-4 w-4 mr-2 text-muted-foreground" />
          <span>Capacity: {windmill.capacity} MW</span>
        </div>
        <div className="flex items-center text-sm">
          <Compass className="h-4 w-4 mr-2 text-muted-foreground" />
          <span>
            {windmill.coordinates.lat.toFixed(4)}, {windmill.coordinates.lng.toFixed(4)}
          </span>
        </div>
        <div className="text-xs text-muted-foreground mt-2">
          Last updated: {windmill.lastUpdated}
        </div>
      </CardContent>
    </Card>
  );
};

export default WindmillCard;
