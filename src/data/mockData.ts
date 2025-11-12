
export interface Windmill {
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
  installationDate: string;
  energyGenerated: number;
}

export const mockWindmills: Windmill[] = [
  {
    id: '1',
    name: 'Green Valley Farm',
    location: 'Pleasanton, CA',
    coordinates: { lat: 37.6663, lng: -121.8762 },
    capacity: 25,
    status: 'active',
    lastUpdated: '2025-05-05',
    installationDate: '2022-04-15',
    energyGenerated: 125000
  },
  {
    id: '2',
    name: 'Sunview Heights',
    location: 'Livermore, CA',
    coordinates: { lat: 37.6819, lng: -121.7681 },
    capacity: 18,
    status: 'maintenance',
    lastUpdated: '2025-05-02',
    installationDate: '2021-08-22',
    energyGenerated: 98000
  },
  {
    id: '3',
    name: 'Bayfront Complex',
    location: 'Dublin, CA',
    coordinates: { lat: 37.7021, lng: -121.9357 },
    capacity: 30,
    status: 'active',
    lastUpdated: '2025-05-06',
    installationDate: '2023-02-10',
    energyGenerated: 140000
  },
  {
    id: '4',
    name: 'Mountain View Station',
    location: 'Hayward, CA',
    coordinates: { lat: 37.6688, lng: -122.0810 },
    capacity: 15,
    status: 'planned',
    lastUpdated: '2025-04-28',
    installationDate: '2025-09-30',
    energyGenerated: 0
  },
  {
    id: '5',
    name: 'Redwood Farm',
    location: 'Castro Valley, CA',
    coordinates: { lat: 37.6941, lng: -122.0858 },
    capacity: 22,
    status: 'active',
    lastUpdated: '2025-05-04',
    installationDate: '2022-11-05',
    energyGenerated: 115000
  },
  {
    id: '6',
    name: 'Hillside Array',
    location: 'San Ramon, CA',
    coordinates: { lat: 37.7799, lng: -121.9780 },
    capacity: 20,
    status: 'active',
    lastUpdated: '2025-05-03',
    installationDate: '2023-06-18',
    energyGenerated: 105000
  }
];

export const getTotalCapacity = (): number => {
  const activeWindmills = mockWindmills.filter(w => w.status === 'active');
  return activeWindmills.reduce((sum, windmill) => sum + windmill.capacity, 0);
};

export const getTotalEnergyGenerated = (): number => {
  return mockWindmills.reduce((sum, windmill) => sum + windmill.energyGenerated, 0);
};

export const getActiveWindmillCount = (): number => {
  return mockWindmills.filter(w => w.status === 'active').length;
};

export const getMaintenanceWindmillCount = (): number => {
  return mockWindmills.filter(w => w.status === 'maintenance').length;
};

export const getPlannedWindmillCount = (): number => {
  return mockWindmills.filter(w => w.status === 'planned').length;
};
