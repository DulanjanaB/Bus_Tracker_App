export interface BusStop {
  id: string
  name: string
  lat: number
  lng: number
  routes: string[]
}

export interface BusRoute {
  id: string
  number: string
  name: string
  color: string
  stops: string[]
  frequency: number // minutes between buses
}

export interface Bus {
  id: string
  routeId: string
  currentStopIndex: number
  lat: number
  lng: number
  nextStopETA: number // minutes
  capacity: number
  occupied: number
}

// Graz Linien bus stops (real locations in Graz, Austria)
export const busStops: BusStop[] = [
  { id: 'stop1', name: 'Hauptbahnhof', lat: 47.0714, lng: 15.4178, routes: ['R1', 'R2', 'R3', 'R5'] },
  { id: 'stop2', name: 'Jakominiplatz', lat: 47.0707, lng: 15.4390, routes: ['R1', 'R2', 'R4', 'R5'] },
  { id: 'stop3', name: 'Universität', lat: 47.0781, lng: 15.4503, routes: ['R1', 'R3'] },
  { id: 'stop4', name: 'LKH Graz', lat: 47.0567, lng: 15.4619, routes: ['R2', 'R3', 'R6'] },
  { id: 'stop5', name: 'Herrengasse', lat: 47.0733, lng: 15.4394, routes: ['R1', 'R2'] },
  { id: 'stop6', name: 'Schloßberg', lat: 47.0761, lng: 15.4373, routes: ['R1', 'R4'] },
  { id: 'stop7', name: 'Dietrichsteinplatz', lat: 47.0685, lng: 15.4479, routes: ['R2', 'R3', 'R4'] },
  { id: 'stop8', name: 'Puntigam', lat: 47.0336, lng: 15.4263, routes: ['R3'] },
  { id: 'stop9', name: 'Graz Ost', lat: 47.0682, lng: 15.4762, routes: ['R1', 'R4', 'R5'] },
  { id: 'stop10', name: 'Eggenberg', lat: 47.0774, lng: 15.3917, routes: ['R2', 'R4', 'R6'] },
  { id: 'stop11', name: 'Neutorgasse', lat: 47.0724, lng: 15.4356, routes: ['R1', 'R2', 'R5'] },
  { id: 'stop12', name: 'Andritz', lat: 47.1089, lng: 15.4189, routes: ['R4', 'R6'] },
  { id: 'stop13', name: 'Messendorf', lat: 47.0229, lng: 15.4587, routes: ['R5'] },
  { id: 'stop14', name: 'Liebenau', lat: 47.0521, lng: 15.4823, routes: ['R4', 'R6'] },
]

// Graz Linien routes - mix of trams (Straßenbahn) and buses
export const busRoutes: BusRoute[] = [
  // TRAM LINES (Straßenbahn)
  {
    id: 'R1',
    number: '1',
    name: 'Mariatrost - Puntigam',
    color: '#E30613',
    stops: ['stop1', 'stop2', 'stop5', 'stop11', 'stop6', 'stop3', 'stop9', 'stop1'],
    frequency: 10
  },
  {
    id: 'R2',
    number: '3',
    name: 'Krenngasse - Andritz',
    color: '#0066B3',
    stops: ['stop1', 'stop2', 'stop11', 'stop5', 'stop7', 'stop4', 'stop10', 'stop1'],
    frequency: 12
  },
  {
    id: 'R3',
    number: '6',
    name: 'St. Peter - Friedhof',
    color: '#F7941D',
    stops: ['stop1', 'stop3', 'stop7', 'stop4', 'stop8', 'stop1'],
    frequency: 15
  },
  {
    id: 'R4',
    number: '7',
    name: 'Wetzelsdorf - Liebenau',
    color: '#7EC845',
    stops: ['stop2', 'stop10', 'stop12', 'stop6', 'stop7', 'stop9', 'stop14', 'stop2'],
    frequency: 20
  },
  // BUS LINES
  {
    id: 'R5',
    number: '30',
    name: 'Hauptbahnhof - Messendorf',
    color: '#FF6B9D',
    stops: ['stop1', 'stop11', 'stop2', 'stop9', 'stop13', 'stop1'],
    frequency: 15
  },
  {
    id: 'R6',
    number: '32',
    name: 'LKH - Andritz',
    color: '#9B59B6',
    stops: ['stop4', 'stop10', 'stop12', 'stop14', 'stop4'],
    frequency: 20
  }
]

// Initial vehicles on Graz routes (mix of trams and buses)
export const initialBuses: Bus[] = [
  // Trams (higher capacity)
  { id: 'tram1', routeId: 'R1', currentStopIndex: 0, lat: 47.0714, lng: 15.4178, nextStopETA: 3, capacity: 180, occupied: 65 },
  { id: 'tram2', routeId: 'R1', currentStopIndex: 4, lat: 47.0761, lng: 15.4373, nextStopETA: 5, capacity: 180, occupied: 98 },
  { id: 'tram3', routeId: 'R2', currentStopIndex: 1, lat: 47.0707, lng: 15.4390, nextStopETA: 2, capacity: 180, occupied: 72 },
  { id: 'tram4', routeId: 'R2', currentStopIndex: 5, lat: 47.0567, lng: 15.4619, nextStopETA: 4, capacity: 180, occupied: 123 },
  { id: 'tram5', routeId: 'R3', currentStopIndex: 2, lat: 47.0685, lng: 15.4479, nextStopETA: 6, capacity: 160, occupied: 54 },
  { id: 'tram6', routeId: 'R3', currentStopIndex: 4, lat: 47.0336, lng: 15.4263, nextStopETA: 3, capacity: 160, occupied: 38 },
  { id: 'tram7', routeId: 'R4', currentStopIndex: 2, lat: 47.1089, lng: 15.4189, nextStopETA: 7, capacity: 160, occupied: 61 },
  { id: 'tram8', routeId: 'R4', currentStopIndex: 5, lat: 47.0682, lng: 15.4762, nextStopETA: 4, capacity: 160, occupied: 75 },
  // Buses (lower capacity)
  { id: 'bus1', routeId: 'R5', currentStopIndex: 0, lat: 47.0714, lng: 15.4178, nextStopETA: 2, capacity: 80, occupied: 32 },
  { id: 'bus2', routeId: 'R5', currentStopIndex: 3, lat: 47.0682, lng: 15.4762, nextStopETA: 5, capacity: 80, occupied: 45 },
  { id: 'bus3', routeId: 'R6', currentStopIndex: 1, lat: 47.0774, lng: 15.3917, nextStopETA: 3, capacity: 90, occupied: 28 },
  { id: 'bus4', routeId: 'R6', currentStopIndex: 3, lat: 47.0521, lng: 15.4823, nextStopETA: 6, capacity: 90, occupied: 51 }
]
