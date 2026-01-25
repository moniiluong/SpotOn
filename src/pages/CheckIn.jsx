import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import studySpots from '../data/studySpots'
import { addCheckIn, getCrowdLevel, getRecentCheckIns } from '../utils/crowdUtils'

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

export default function CheckIn() {
  const { spotId } = useParams()
  const spot = studySpots.find((s) => s.id === spotId)
  const [submitted, setSubmitted] = useState(false)

  if (!spot) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'white', backgroundColor: '#1a1a1a', minHeight: 'calc(100vh - 60px)' }}>
        <h2>Spot not found</h2>
        <p style={{ color: '#999' }}>This QR code doesn't match any study spot.</p>
        <Link to="/user" style={{ color: '#4a9eff', textDecoration: 'none' }}>Back to map</Link>
      </div>
    )
  }

  function handleSubmit(level) {
    addCheckIn(spot.name, level)
    setSubmitted(true)
  }

  const crowdLevel = getCrowdLevel(spot.name)
  const recentCount = getRecentCheckIns(spot.name).length

  return (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'white', backgroundColor: '#1a1a1a', minHeight: 'calc(100vh - 60px)' }}>
      <h2 style={{ marginBottom: '0.25rem' }}>{spot.name}</h2>
      <p style={{ color: '#999', fontSize: '0.85rem', margin: '0 0 1.5rem' }}>{spot.description}</p>

      {/* Current status */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{
          padding: '4px 12px',
          borderRadius: '12px',
          fontSize: '0.8rem',
          fontWeight: 600,
          backgroundColor: crowdLevel ? CROWD_COLORS[crowdLevel] : '#555',
          color: 'white',
        }}>
          {crowdLevel ? CROWD_LABELS[crowdLevel] : 'No Data'}
        </span>
        <span style={{ fontSize: '0.75rem', color: '#999', marginLeft: '0.5rem' }}>
          {recentCount} check-in{recentCount !== 1 ? 's' : ''} (last hr)
        </span>
      </div>

      {!submitted ? (
        <div style={{ maxWidth: '320px', margin: '0 auto' }}>
          <p style={{ fontSize: '1rem', marginBottom: '1rem' }}>How full is it right now?</p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { level: 'empty', label: 'Empty', color: '#4caf50' },
              { level: 'medium', label: 'Medium', color: '#ff9800' },
              { level: 'full', label: 'Full', color: '#f44336' },
            ].map(({ level, label, color }) => (
              <button
                key={level}
                onClick={() => handleSubmit(level)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: color,
                  color: 'white',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '1.1rem', color: '#4caf50', marginBottom: '1rem' }}>
            Thanks for checking in!
          </p>
          <Link to="/" style={{ color: '#4a9eff', textDecoration: 'none', fontSize: '0.9rem' }}>
            View the map
          </Link>
        </div>
      )}
    </div>
  )
}
