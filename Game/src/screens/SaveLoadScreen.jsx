import { useState } from 'react'
import { useGameStore } from '../stores/gameStore'
import { getAllSaves, writeSave, getSave } from '../utils/saveManager'
import SaveSlot from '../components/SaveSlot'
import config from '../data/config.json'

export default function SaveLoadScreen() {
  const store = useGameStore()
  const mode = store.saveLoadMode
  const isSave = mode === 'save'
  const [page, setPage] = useState(0)
  const [saves, setSaves] = useState(getAllSaves())

  const perPage = config.saveSlotsPerPage
  const totalPages = config.savePages
  const startIdx = page * perPage

  function handleSlotClick(slotIndex) {
    if (isSave) {
      const monthConfig = config.months.find(m => m.month === store.currentMonth)
      const label = monthConfig
        ? `${monthConfig.month}月 - ${monthConfig.title}`
        : `${store.currentMonth}月`
      const state = store.getSerializableState()
      writeSave(slotIndex, state, label)
      setSaves(getAllSaves())
    } else {
      const save = getSave(slotIndex)
      if (save) {
        store.loadState(save.data)
      }
    }
  }

  const slots = Array.from({ length: perPage }, (_, i) => {
    const idx = startIdx + i
    return { index: idx, data: saves[idx] || null }
  })

  return (
    <div className="saveload-screen">
      <div className="saveload-screen__header">
        <h2>{isSave ? 'セーブ' : 'ロード'}</h2>
        <button className="btn btn--secondary btn--small" onClick={() => store.goBack()}>戻る</button>
      </div>

      <div className="saveload-screen__grid">
        {slots.map(s => (
          <SaveSlot key={s.index} slot={s.data} index={s.index} onClick={handleSlotClick} />
        ))}
      </div>

      <div className="saveload-screen__pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`saveload-screen__page-btn ${page === i ? 'active' : ''}`}
            onClick={() => setPage(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}
