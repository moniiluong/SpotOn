import { useState, useCallback } from 'react'
import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, Marker, ZoomControl } from 'react-leaflet'
import L from 'leaflet'
import { QRCodeSVG } from 'qrcode.react'
import studySpots from '../data/studySpots'
import { getCrowdLevel, getRecentCheckIns, addCheckIn } from '../utils/crowdUtils'
import ChatWidget from '../assets/chatBox'
import PopularTimesChart from '../assets/barChart'
import "./User.css"

const data = [
  { label: "6 AM", value: 10 },
  { label: "7 AM", value: 20 },
  { label: "8 AM", value: 45 },
  { label: "9 AM", value: 70 },
  { label: "10 AM", value: 85 },
  { label: "11 AM", value: 90 },
  { label: "12 PM", value: 80 },
  { label: "1 PM", value: 65 },
  { label: "2 PM", value: 50 },
  { label: "3 PM", value: 40 },
  { label: "4 PM", value: 30 },
  { label: "5 PM", value: 25 },
  { label: "6 PM", value: 20 }, 
];

const searchItem = ['Fayette House','Noyes','Fribley Commons','Veale Center','Olin Building','Nord Hall','Rockefeller Building','Eldred Hall','Agnar Pytte Center','Tomlinson Hall','Crawford Hall','Kelvin Smith Library (KSL)','Thwing Center','Tinkham Veale',]


const MARKER_COLORS = {
  available: 'green',
  medium: 'orange',
  crowded: 'red',
  none: 'blue',
}


function NavBar({ setSelected, setCheckInOpen, setLastCheckIn, showAvailableOnly, onToggleAvailable }) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)

  const handleSearch = (value) => {
    setQuery(value)

    if (!value.trim()) {
      setResults([])
      return
    }

    const filtered = studySpots.filter((spot) =>
      spot.name.toLowerCase().includes(value.toLowerCase())
    )

    setResults(filtered)
    setShowDropdown(true)
  }

  const handleSelectSpot = (spot) => {
    setSelected(spot)
    setCheckInOpen(false)
    setLastCheckIn(null)

    setQuery(spot.name)
    setShowDropdown(false)
  }

  const handleIconClick = () => {
    if (results.length > 0) {
      handleSelectSpot(results[0])
    }
  }

  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />
      <nav className="navbar">
        <div className="nav-left">
          <div className="search-wrapper">
            <div className="search-box">
              <span
                className="material-icons search-icon"
                onClick={handleIconClick}
              >
                search
              </span>

              <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={() => query && setShowDropdown(true)}
              />
            </div>

            {showDropdown && results.length > 0 && (
              <div className="search-dropdown">
                {results.map((spot) => (
                  <div
                    key={spot.id}
                    className="search-item"
                    onClick={() => handleSelectSpot(spot)}
                  >
                    {spot.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            className={`tag ${showAvailableOnly ? 'tag-active' : ''}`}
            type="button"
            onClick={onToggleAvailable}
          >
            <span className="material-icons">check_circle</span>
            <span>Available</span>
          </button>

          <div className="tag">
            <span className="material-icons">volume_off</span>
            <span>Quiet Study</span>
          </div>
        </div>

        <div className="nav-right">
          <div className="user-circle">
            <span className="material-icons user-icon">account_circle</span>
          </div>
        </div>
      </nav>

      <div className="navbar-spacer" />
    </>
  )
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

export default function User() {
  const [selected, setSelected] = useState(null)
  const [checkInOpen, setCheckInOpen] = useState(false)
  const [lastCheckIn, setLastCheckIn] = useState(null)
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)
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

  const filteredSpots = showAvailableOnly
    ? studySpots.filter((spot) => getCrowdLevel(spot.name) === 'available')
    : studySpots

  return (
    <div>
 
      <NavBar
        setSelected={setSelected}
        setCheckInOpen={setCheckInOpen}
        setLastCheckIn={setLastCheckIn}
        showAvailableOnly={showAvailableOnly}
        onToggleAvailable={() => {
          setShowAvailableOnly((prev) => {
            const next = !prev
            if (next && selected && getCrowdLevel(selected.name) !== 'available') {
              setSelected(null)
            }
            return next
          })
        }}
      />

    <div style={{ display: 'flex', height: 'calc(100vh)' }}>
      <ChatWidget backendUrl="http://localhost:8000/chat" />
      <div style={{ width: '400px', overflowY: 'auto', padding: '1rem', backgroundColor: '#ffffff', color: '#0f172a', borderRightColor: '#0bd3b2', borderRightWidth: '2px', borderStyle: 'solid' }}>
        <h3 style={{ marginBottom: '1rem', marginTop: "70px", color: '#0f172a' }}>Study Spots</h3>
        {selected ? (
          <div style={{ padding: '0.9rem', backgroundColor: '#f5f9fb', borderRadius: '12px', borderColor: '#0bd3b2', borderStyle: 'solid', borderWidth: '1px', boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)' }}>
            <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>{selected.name}</strong>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: '#334155' }}>{selected.description}</p>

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
                    <span style={{ fontSize: '0.7rem', color: '#475569' }}>
                      {recentCount} check-in{recentCount !== 1 ? 's' : ''} (last hr)
                    </span>
                  </div>
                </div>
              )
            })()}

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '0.75rem' }}>
              {selected.tags.map((tag) => (
                <span key={tag} style={{
                  padding: '3px 10px',
                  borderRadius: '10px',
                  fontSize: '0.7rem',
                  backgroundColor: '#0bd3b2',
                  color: '#ffffff',
                  border: '1px solid #0aa999',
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
                backgroundColor: '#0bd3b2',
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
              <p style={{ fontSize: '0.8rem', color: '#0aa999', margin: '0.5rem 0 0' }}>
                Checked in as {lastCheckIn}!
              </p>
            )}

            {/* QR Code */}
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '0 0 0.5rem' }}>
                Scan to check in
              </p>
              <div style={{ backgroundColor: 'white', padding: '8px', borderRadius: '8px', display: 'inline-block' }}>
                <QRCodeSVG value={getCheckInUrl(selected)} size={120} />
              </div>
            </div>

            <hr style={{marginTop:'20px', marginBottom: '20px', borderColor:'#0bd3b2'}}/>

            <div>
            <p style={{ color: '#0f172a', fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}>Popular time</p>
            <PopularTimesChart data={data} />

            </div>

            <hr style={{marginTop:'20px', marginBottom: '20px', borderColor:'#0bd3b2'}}/>

            <div style={{ color: '#0f172a', fontFamily: '"Montserrat", sans-serif', fontWeight: 600 }}>
              <p> Available Room</p>

              <div style={{marginTop: '20px'}}>
                <div style={{display: 'flex',borderStyle:'solid' , borderWidth:'0.1px', borderColor:'black', borderRadius:'10px'}}>
                  <p style={{padding: '15px 15px',borderStyle:'solid' , borderWidth:'0.1px', borderColor:'white', borderRadius:'10px'}}>1F</p>
                  <div style={{margin:'0px 0px', padding:'15px 15px'}}>
                    <p>24 Available seat</p>
                  </div>
                </div>
                <div style={{display: 'flex',borderStyle:'solid' , borderWidth:'0.1px', borderColor:'black', borderRadius:'10px', marginTop: '10px'}}>
                  <p style={{padding:'15px 15px',borderStyle:'solid' , borderWidth:'0.1px', borderColor:'white', borderRadius:'10px'}}>2F</p>
                  <div style={{margin:'0px 0px', padding:'15px 15px'}}>
                    <p>15 Available seat</p>
                  </div>
                </div>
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
        zoomControl={false}
        >
        <ZoomControl position="bottomleft" />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        {filteredSpots.map((spot) => (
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
    </div>
  )
}
