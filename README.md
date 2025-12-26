# 🚊 Graz Linien Live Tracker

> Real-time public transport tracking system for Graz, Austria's tram and bus network

A modern, feature-rich web application built with Vue 3 and TypeScript that provides real-time tracking, route information, and interactive maps for Graz Linien public transportation network.

![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

### 🎯 Core Functionality
- **Real-time Vehicle Tracking** - Live positions of trams and buses on interactive map
- **Route Information** - Detailed information for all Graz Linien tram (1, 3, 6, 7) and bus routes (30, 32)
- **Stop Schedules** - Real-time departure times with countdown timers
- **Interactive Maps** - Powered by Leaflet.js with custom markers and route visualization
- **Search & Filter** - Quick search for routes, stops, and vehicles

### 💫 User Experience
- **Favorites System** - Save frequently used routes and stops with LocalStorage persistence
- **Dark Mode** - Eye-friendly dark theme with system preference detection
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Real-time Simulation** - Live vehicle movement simulation for demonstration
- **Smart Statistics** - Dashboard with active vehicles, routes, and stops metrics

### 🛠️ Technical Features
- **Type-Safe** - Full TypeScript implementation with strict type checking
- **State Management** - Centralized Pinia store with computed getters
- **Vue Router** - Client-side routing with 5 main views
- **API-Ready** - Service layer prepared for Graz Linien API integration
- **GTFS Compatible** - Standard transit data format structure

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/DulanjanaB/Bus_Tracker_App.git
cd Bus_Tracker_App

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Type-check and build
npm run build

# Preview production build
npm run preview
```

### Development Commands

```bash
# Run unit tests
npm run test:unit

# Lint and fix files
npm run lint

# Type checking
npm run type-check
```

## 📁 Project Structure

```
bus-tracker-app/
├── src/
│   ├── components/          # Reusable Vue components
│   │   ├── MapView.vue     # Interactive Leaflet map
│   │   ├── RouteCard.vue   # Route display component
│   │   ├── StopCard.vue    # Stop information card
│   │   ├── SearchBar.vue   # Search functionality
│   │   ├── StatCard.vue    # Statistics display
│   │   └── RealtimeDepartures.vue  # Live departures
│   ├── views/              # Page-level components
│   │   ├── DashboardView.vue      # Main dashboard
│   │   ├── RoutesView.vue         # Routes & stops listing
│   │   ├── MapView.vue            # Full-screen map
│   │   ├── FavoritesView.vue      # Saved items
│   │   └── APIView.vue            # API integration demo
│   ├── stores/             # Pinia state management
│   │   └── busStore.ts     # Central application store
│   ├── services/           # API services
│   │   └── grazLinienAPI.ts  # Graz Linien API service
│   ├── composables/        # Vue composables
│   │   └── useGrazLinienAPI.ts  # API data management
│   ├── data/               # Mock data & types
│   │   └── mockData.ts     # Graz Linien network data
│   ├── router/             # Vue Router configuration
│   │   └── index.ts
│   ├── assets/             # Static assets & styles
│   │   └── main.css        # Global styles with Tailwind
│   ├── App.vue             # Root component
│   └── main.ts             # Application entry point
├── public/                 # Static public assets
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies

```

## 🛤️ Routes & Network Coverage

### Tram Lines
- **Line 1** - Mariatrost ↔ Puntigam (Blue)
- **Line 3** - Krenngasse ↔ Schönau (Orange)
- **Line 6** - St. Peter ↔ Laudongasse (Red)
- **Line 7** - LKH West ↔ Wetzelsdorf (Green)

### Bus Lines
- **Line 30** - Hauptbahnhof ↔ Gösting (Purple)
- **Line 32** - Andritz ↔ Flughafen (Teal)

## 🔧 Tech Stack

### Frontend Framework
- **Vue 3.5** - Progressive JavaScript framework with Composition API
- **TypeScript 5.7** - Type-safe JavaScript superset
- **Vite 7.3** - Next-generation frontend tooling

### State & Routing
- **Pinia** - Vue store with intuitive API
- **Vue Router** - Official Vue.js routing library

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **PostCSS** - CSS transformation with Autoprefixer

### Maps & Visualization
- **Leaflet.js** - Open-source interactive maps library
- **OpenStreetMap** - Collaborative mapping data

### Development Tools
- **Vitest** - Vite-native unit testing framework
- **ESLint** - JavaScript/TypeScript linting
- **vue-tsc** - TypeScript type checking for Vue

## 🔌 API Integration

The application is structured to integrate with the Graz Linien API. Currently using mock data for demonstration.

### API Service Layer

```typescript
// services/grazLinienAPI.ts
class GrazLinienAPI {
  getStops(): Promise<BusStop[]>
  getRoutes(): Promise<BusRoute[]>
  getVehiclePositions(): Promise<Bus[]>
  getDepartures(stopId: string): Promise<Departure[]>
}
```

### Using the API Composable

```typescript
// In your component
import { useGrazLinienAPI } from '@/composables/useGrazLinienAPI'

const { data, loading, error, refresh } = useGrazLinienAPI()
```

### Real API Endpoints (Ready for Integration)

Replace mock implementation in `grazLinienAPI.ts` with:
- `GET /api/stops` - All stops with coordinates
- `GET /api/routes` - Route information with geometry
- `GET /api/vehicles/positions` - Real-time vehicle locations
- `GET /api/stops/:stopId/departures` - Live departure times

## 🌐 Deployment

### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### GitHub Pages

```bash
# Set base in vite.config.ts
base: '/Bus_Tracker_App/'

# Build and deploy
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow Vue 3 Composition API patterns
- Use TypeScript for all new code
- Add unit tests for new features
- Follow existing code style (ESLint configuration)
- Update documentation for significant changes

## 🗺️ Roadmap

- [ ] **Real API Integration** - Connect to live Graz Linien API
- [ ] **Route Planning** - Multi-stop journey planner
- [ ] **Accessibility** - Service alerts and disruptions
- [ ] **PWA Support** - Offline functionality and push notifications
- [ ] **Multi-language** - German/English language toggle
- [ ] **Historical Data** - Route punctuality analytics
- [ ] **User Accounts** - Cloud sync for favorites across devices
- [ ] **Mobile Apps** - React Native iOS/Android versions

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Graz Linien** - Public transport operator for Graz, Austria
- **OpenStreetMap** - Mapping data contributors
- **Leaflet.js** - Open-source mapping library
- **Vue.js Team** - Excellent framework and documentation

## 📧 Contact

**Dulanjana Bhagya** - [@DulanjanaB](https://github.com/DulanjanaB)

Project Link: [https://github.com/DulanjanaB/Bus_Tracker_App](https://github.com/DulanjanaB/Bus_Tracker_App)

---

<p align="center">Made with ❤️ for Graz public transport users</p>
