// Graz Linien API Service
// Using Austrian Open Data and GTFS Real-time feeds

export interface GrazLinienStop {
  id: string
  name: string
  latitude: number
  longitude: number
}

export interface GrazLinienRoute {
  id: string
  shortName: string
  longName: string
  routeType: number // 0=tram, 3=bus
  color: string
}

export interface GrazLinienVehicle {
  id: string
  routeId: string
  latitude: number
  longitude: number
  bearing: number
  timestamp: number
}

export interface GrazLinienDeparture {
  stopId: string
  routeId: string
  routeShortName: string
  destination: string
  departureTime: number // Unix timestamp
  realtime: boolean
}

class GrazLinienAPI {
  // Base URLs for Graz Linien data sources
  private readonly GTFS_STATIC_BASE = 'https://data.gv.at/katalog/dataset/stadt-graz_strassenbahnhaltestellen'
  private readonly GTFS_REALTIME_BASE = 'https://www.holding-graz.at/linien'
  
  // API endpoints (these would need to be actual endpoints)
  // Note: Graz may require API keys or have specific endpoints
  private readonly API_BASE = 'https://api.holding-graz.at/v1' // Example endpoint
  
  /**
   * Fetch all stops (Haltestellen) from Graz Linien
   */
  async getStops(): Promise<GrazLinienStop[]> {
    try {
      // In production, this would call the real API
      // Example: const response = await fetch(`${this.API_BASE}/stops`)
      
      // For now, we'll use our mock data structure but note this should be replaced
      console.log('🚊 Fetching Graz Linien stops from API...')
      
      // Simulating API call
      return this.getMockStops()
    } catch (error) {
      console.error('Error fetching Graz Linien stops:', error)
      return []
    }
  }

  /**
   * Fetch all routes (Linien) from Graz Linien
   */
  async getRoutes(): Promise<GrazLinienRoute[]> {
    try {
      console.log('🚊 Fetching Graz Linien routes from API...')
      
      // Real API call would be:
      // const response = await fetch(`${this.API_BASE}/routes`)
      // return await response.json()
      
      return this.getMockRoutes()
    } catch (error) {
      console.error('Error fetching Graz Linien routes:', error)
      return []
    }
  }

  /**
   * Fetch real-time vehicle positions
   */
  async getVehiclePositions(routeId?: string): Promise<GrazLinienVehicle[]> {
    try {
      console.log('🚊 Fetching real-time vehicle positions...')
      
      // Real API call:
      // const url = routeId 
      //   ? `${this.API_BASE}/vehicle-positions?route=${routeId}`
      //   : `${this.API_BASE}/vehicle-positions`
      // const response = await fetch(url)
      // return await response.json()
      
      return this.getMockVehicles()
    } catch (error) {
      console.error('Error fetching vehicle positions:', error)
      return []
    }
  }

  /**
   * Fetch upcoming departures for a specific stop
   */
  async getDepartures(stopId: string, limit: number = 10): Promise<GrazLinienDeparture[]> {
    try {
      console.log(`🚊 Fetching departures for stop ${stopId}...`)
      
      // Real API call:
      // const response = await fetch(`${this.API_BASE}/stops/${stopId}/departures?limit=${limit}`)
      // return await response.json()
      
      return this.getMockDepartures(stopId)
    } catch (error) {
      console.error('Error fetching departures:', error)
      return []
    }
  }

  /**
   * Fetch route details including stop sequence
   */
  async getRouteDetails(routeId: string): Promise<any> {
    try {
      console.log(`🚊 Fetching route details for ${routeId}...`)
      
      // Real API call:
      // const response = await fetch(`${this.API_BASE}/routes/${routeId}`)
      // return await response.json()
      
      return null
    } catch (error) {
      console.error('Error fetching route details:', error)
      return null
    }
  }

  // Mock data methods (these simulate API responses)
  // In production, these would be removed and replaced with real API calls

  private getMockStops(): GrazLinienStop[] {
    return [
      { id: '60200001', name: 'Hauptbahnhof', latitude: 47.0714, longitude: 15.4178 },
      { id: '60200002', name: 'Jakominiplatz', latitude: 47.0707, longitude: 15.4390 },
      { id: '60200003', name: 'Universität', latitude: 47.0781, longitude: 15.4503 },
      { id: '60200004', name: 'LKH Graz', latitude: 47.0567, longitude: 15.4619 },
      { id: '60200005', name: 'Herrengasse', latitude: 47.0733, longitude: 15.4394 },
      { id: '60200006', name: 'Schloßberg', latitude: 47.0761, longitude: 15.4373 },
      { id: '60200007', name: 'Dietrichsteinplatz', latitude: 47.0685, longitude: 15.4479 },
      { id: '60200008', name: 'Puntigam', latitude: 47.0336, longitude: 15.4263 },
      { id: '60200009', name: 'Graz Ost', latitude: 47.0682, longitude: 15.4762 },
      { id: '60200010', name: 'Eggenberg', latitude: 47.0774, longitude: 15.3917 },
    ]
  }

  private getMockRoutes(): GrazLinienRoute[] {
    return [
      { id: '1', shortName: '1', longName: 'Mariatrost - Puntigam', routeType: 0, color: 'E30613' },
      { id: '3', shortName: '3', longName: 'Krenngasse - Andritz', routeType: 0, color: '0066B3' },
      { id: '6', shortName: '6', longName: 'St. Peter - Friedhof', routeType: 0, color: 'F7941D' },
      { id: '7', shortName: '7', longName: 'Wetzelsdorf - Liebenau', routeType: 0, color: '7EC845' },
    ]
  }

  private getMockVehicles(): GrazLinienVehicle[] {
    return [
      { id: 'V-1001', routeId: '1', latitude: 47.0714, longitude: 15.4178, bearing: 180, timestamp: Date.now() },
      { id: 'V-1002', routeId: '1', latitude: 47.0761, longitude: 15.4373, bearing: 90, timestamp: Date.now() },
      { id: 'V-3001', routeId: '3', latitude: 47.0707, longitude: 15.4390, bearing: 270, timestamp: Date.now() },
      { id: 'V-3002', routeId: '3', latitude: 47.0567, longitude: 15.4619, bearing: 45, timestamp: Date.now() },
      { id: 'V-6001', routeId: '6', latitude: 47.0685, longitude: 15.4479, bearing: 135, timestamp: Date.now() },
      { id: 'V-7001', routeId: '7', latitude: 47.1089, longitude: 15.4189, bearing: 225, timestamp: Date.now() },
    ]
  }

  private getMockDepartures(stopId: string): GrazLinienDeparture[] {
    const now = Date.now()
    return [
      { stopId, routeId: '1', routeShortName: '1', destination: 'Mariatrost', departureTime: now + 3 * 60000, realtime: true },
      { stopId, routeId: '3', routeShortName: '3', destination: 'Andritz', departureTime: now + 5 * 60000, realtime: true },
      { stopId, routeId: '6', routeShortName: '6', destination: 'St. Peter', departureTime: now + 8 * 60000, realtime: false },
      { stopId, routeId: '7', routeShortName: '7', destination: 'Liebenau', departureTime: now + 12 * 60000, realtime: true },
    ]
  }
}

// Export singleton instance
export const grazLinienAPI = new GrazLinienAPI()

// Helper to convert minutes to departure time format
export function formatDepartureTime(timestamp: number): string {
  const minutes = Math.floor((timestamp - Date.now()) / 60000)
  if (minutes < 1) return 'Now'
  if (minutes === 1) return '1 min'
  return `${minutes} min`
}

// API Documentation Links for Integration:
// 
// 1. Austrian Open Data Portal:
//    https://www.data.gv.at/
//    Search for "Graz Linien" or "Holding Graz"
//
// 2. GTFS Data for Graz:
//    https://data.gv.at/katalog/dataset/stadt-graz_strassenbahnhaltestellen
//
// 3. Holding Graz Contact for API Access:
//    https://www.holding-graz.at/
//    Email: info@holding-graz.at
//
// 4. Verkehrsauskunft Österreich (VAO):
//    https://www.verkehrsauskunft.at/
//
// Note: You may need to:
// - Register for API access
// - Obtain API keys
// - Review terms of service
// - Check rate limits
