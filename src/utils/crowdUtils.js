const STORAGE_KEY = 'campuspulse_checkins'
const EXPIRY_MINUTES = 60

function getAllCheckIns() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveAllCheckIns(checkIns) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checkIns))
}

export function getRecentCheckIns(spotName) {
  const cutoff = Date.now() - EXPIRY_MINUTES * 60 * 1000
  return getAllCheckIns().filter(
    (c) => c.spotName === spotName && c.timestamp > cutoff
  )
}

export function addCheckIn(spotName, crowdLevel) {
  const checkIns = getAllCheckIns()
  checkIns.push({ spotName, crowdLevel, timestamp: Date.now() })
  saveAllCheckIns(checkIns)
}

export function getCrowdLevel(spotName) {
  const recent = getRecentCheckIns(spotName)
  if (recent.length === 0) return null

  const scoreMap = { empty: 0, medium: 1, full: 2 }
  const total = recent.reduce((sum, c) => sum + (scoreMap[c.crowdLevel] ?? 1), 0)
  const avg = total / recent.length

  if (avg < 0.67) return 'available'
  if (avg < 1.34) return 'medium'
  return 'crowded'
}
