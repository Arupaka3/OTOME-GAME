const SAVE_KEY = 'otome_saves'
const LATEST_KEY = 'otome_latest_slot'

export function getAllSaves() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function getSave(slotId) {
  const saves = getAllSaves()
  return saves[slotId] || null
}

export function writeSave(slotId, gameState, label) {
  const saves = getAllSaves()
  saves[slotId] = {
    slotId,
    timestamp: Date.now(),
    label: label || `${gameState.currentMonth}月`,
    data: gameState,
  }
  localStorage.setItem(SAVE_KEY, JSON.stringify(saves))
  localStorage.setItem(LATEST_KEY, String(slotId))
  return saves[slotId]
}

export function deleteSave(slotId) {
  const saves = getAllSaves()
  delete saves[slotId]
  localStorage.setItem(SAVE_KEY, JSON.stringify(saves))
}

export function getLatestSave() {
  const latestSlot = localStorage.getItem(LATEST_KEY)
  if (latestSlot === null) return null
  return getSave(Number(latestSlot))
}

export function hasSaveData() {
  const saves = getAllSaves()
  return Object.keys(saves).length > 0
}
