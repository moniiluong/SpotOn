# SpotOn

A campus study spot finder for Case Western Reserve University (CWRU) students. SpotOn helps students discover available study spaces across campus with real-time crowd tracking powered by community check-ins.

## Features

- **Interactive Campus Map** - Browse 14+ study locations across CWRU campus with color-coded markers showing availability
- **Real-Time Crowd Tracking** - See how crowded each spot is based on recent student check-ins
- **QR Code Check-In** - Scan QR codes at study spots to quickly report crowd levels
- **Smart Filtering** - Study spots tagged with amenities like quiet zones, outlets, whiteboards, and food nearby
- **Mobile Friendly** - Responsive design works on phones for on-the-go spot hunting

## Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **React Router** - Client-side routing
- **Leaflet / React-Leaflet** - Interactive maps
- **qrcode.react** - QR code generation
- **LocalStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/lone2307/SpotOn.git
cd SpotOn

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Pros

- **No Backend Required** - Runs entirely in the browser using LocalStorage, making it easy to deploy and maintain
- **Simple UX** - Minimal clicks to check in or view spot availability
- **Community-Driven Data** - Crowd levels reflect real student experiences in the past hour
- **Lightweight** - Fast loading with minimal dependencies
- **Offline Map Support** - Uses OpenStreetMap tiles, works with cached tiles
- **QR Integration** - Physical QR codes can be placed at actual locations for seamless check-ins

## Cons

- **No Data Persistence Across Devices** - LocalStorage means check-ins are device-specific and not shared
- **No User Authentication** - Anyone can check in without verification
- **Limited to CWRU Campus** - Currently hardcoded for Case Western study spots only
- **No Historical Analytics** - Data expires after 1 hour, no long-term trends
- **Relies on User Participation** - Accuracy depends on students actively checking in

## Future Development

- **Backend Integration** - Add a database (Firebase, Supabase, or PostgreSQL) to persist check-ins across all users
- **User Accounts** - Authentication system with check-in history and reputation scores
- **Push Notifications** - Alert users when their favorite spots become available
- **Historical Data & Trends** - Show patterns like "usually crowded on Mondays at 2pm"
- **Expanded Campus Support** - Add other universities or allow custom spot creation
- **Reservation System** - Book study rooms directly through the app
- **Accessibility Features** - Add filters for wheelchair-accessible spots
- **Dark/Light Mode Toggle** - User preference for UI theme
- **Native Mobile App** - React Native version for better mobile experience
- **AI Recommendations** - Suggest optimal study spots based on time, preferences, and historical patterns

## Team

Built by Harvey Nghiem, Monica Luong, and Mai Tran - Computer Science and Finance students at CWRU.

## License

MIT
