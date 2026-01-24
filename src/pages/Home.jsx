import { useState, useCallback } from 'react'
import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import { QRCodeSVG } from 'qrcode.react'
import studySpots from '../data/studySpots'
import { getCrowdLevel, getRecentCheckIns, addCheckIn } from '../utils/crowdUtils'

const MARKER_COLORS = {
  available: 'green',
  medium: 'orange',
  crowded: 'red',
  none: 'blue',
}

function createIcon(color) {
  if (color === 'blue') {
    return new L.Icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    })
  }
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    iconRetinaUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  })
}

const icons = {
  blue: createIcon('blue'),
  green: createIcon('green'),
  orange: createIcon('orange'),
  red: createIcon('red'),
}

const CROWD_LABELS = {
  available: 'Available',
  medium: 'Medium',
  crowded: 'Crowded',
}

const CROWD_COLORS = {
  available: '#4caf50',
  medium: '#ff9800',
  crowded: '#f44336',
}

const TAG_LABELS = {
  quiet: 'Quiet',
  'group-friendly': 'Group Friendly',
  outlets: 'Outlets',
  whiteboard: 'Whiteboard',
  'open-late': 'Open Late',
  'food-nearby': 'Food Nearby',
}

export default function Home() {
  const [selected, setSelected] = useState(null)
  const [checkInOpen, setCheckInOpen] = useState(false)
  const [lastCheckIn, setLastCheckIn] = useState(null)
  const [, setTick] = useState(0)

  const forceUpdate = useCallback(() => setTick((t) => t + 1), [])

  function handleCheckIn(level) {
    addCheckIn(selected.name, level)
    setCheckInOpen(false)
    setLastCheckIn(level)
    forceUpdate()
    setTimeout(() => setLastCheckIn(null), 2000)
  }

  function getMarkerIcon(spot) {
    const level = getCrowdLevel(spot.name)
    const color = level ? MARKER_COLORS[level] : MARKER_COLORS.none
    return icons[color]
  }

  function getCheckInUrl(spot) {
    return `${window.location.origin}/#/checkin/${spot.id}`
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 60px)' }}>
      <div style={{ width: '300px', overflowY: 'auto', padding: '1rem', backgroundColor: '#1a1a1a', color: 'white' }}>
        <h3 style={{ marginBottom: '1rem' }}>Study Spots</h3>
        {selected ? (
          <div style={{ padding: '0.75rem', backgroundColor: '#2a2a2a', borderRadius: '8px' }}>
            <strong style={{ fontSize: '1.05rem' }}>{selected.name}</strong>
            <p style={{ margin: '0.5rem 0', fontSize: '0.85rem', color: '#ccc' }}>{selected.description}</p>

            {/* Crowd Level */}
            {(() => {
              const level = getCrowdLevel(selected.name)
              const recentCount = getRecentCheckIns(selected.name).length
              return (
                <div style={{ margin: '0.75rem 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: level ? CROWD_COLORS[level] : '#555',
                      color: 'white',
                    }}>
                      {level ? CROWD_LABELS[level] : 'No Data'}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#999' }}>
                      {recentCount} check-in{recentCount !== 1 ? 's' : ''} (last hr)
                    </span>
                  </div>
                </div>
              )
            })()}

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '0.75rem' }}>
              {selected.tags.map((tag) => (
                <span key={tag} style={{
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '0.7rem',
                  backgroundColor: '#3a3a3a',
                  color: '#ddd',
                  border: '1px solid #555',
                }}>
                  {TAG_LABELS[tag] || tag}
                </span>
              ))}
            </div>

            {/* Check-In Button */}
            {!checkInOpen && !lastCheckIn && (
              <button
                onClick={() => setCheckInOpen(true)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#4a9eff',
                  color: 'white',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                }}
              >
                Check In
              </button>
            )}

            {/* Check-In Options */}
            {checkInOpen && (
              <div>
                <p style={{ fontSize: '0.8rem', color: '#aaa', margin: '0 0 0.5rem' }}>How full is it?</p>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {[
                    { level: 'empty', label: 'Empty', color: '#4caf50' },
                    { level: 'medium', label: 'Medium', color: '#ff9800' },
                    { level: 'full', label: 'Full', color: '#f44336' },
                  ].map(({ level, label, color }) => (
                    <button
                      key={level}
                      onClick={() => handleCheckIn(level)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: color,
                        color: 'white',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Check-In Confirmation */}
            {lastCheckIn && (
              <p style={{ fontSize: '0.8rem', color: '#4caf50', margin: '0.5rem 0 0' }}>
                Checked in as {lastCheckIn}!
              </p>
            )}

            {/* QR Code */}
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: '#999', margin: '0 0 0.5rem' }}>
                Scan to check in
              </p>
              <div style={{ backgroundColor: 'white', padding: '8px', borderRadius: '8px', display: 'inline-block' }}>
                <QRCodeSVG value={getCheckInUrl(selected)} size={120} />
              </div>
            </div>
          </div>
        ) : (
          <p style={{ fontSize: '0.85rem', color: '#999' }}>Click a pin on the map to see details.</p>
        )}
      </div>
      <MapContainer
        center={[41.5045, -81.6060]}
        zoom={15}
        style={{ flex: 1, height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {studySpots.map((spot) => (
          <Marker
            key={spot.id}
            position={spot.position}
            icon={getMarkerIcon(spot)}
            eventHandlers={{
              click: () => {
                setSelected(spot)
                setCheckInOpen(false)
                setLastCheckIn(null)
              },
            }}
          />
        ))}
      </MapContainer>
    </div>
  )
}
