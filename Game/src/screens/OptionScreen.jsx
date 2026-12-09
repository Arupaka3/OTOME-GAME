import { useState } from 'react'
import { useGameStore } from '../stores/gameStore'
import { setBgmVolume, setSeVolume } from '../utils/audioManager'
import characterData from '../data/characters.json'

export default function OptionScreen() {
  const store = useGameStore()
  const bgmVolume = useGameStore(s => s.bgmVolume)
  const seVolume = useGameStore(s => s.seVolume)
  const [tab, setTab] = useState('volume')
  const metCharacters = useGameStore(s => s.metCharacters)

  function handleBgmChange(e) {
    const v = Number(e.target.value)
    store.setVolume('bgm', v)
    setBgmVolume(v)
  }

  function handleSeChange(e) {
    const v = Number(e.target.value)
    store.setVolume('se', v)
    setSeVolume(v)
  }

  function handleReset() {
    store.resetVolume()
    setBgmVolume(70)
    setSeVolume(70)
  }

  const allCharacters = [...characterData.targets, ...characterData.others]

  return (
    <div className="option-screen">
      <div className="option-screen__header">
        <h2>オプション</h2>
        <button className="btn btn--secondary btn--small" onClick={() => store.goBack()}>戻る</button>
      </div>

      <div className="option-screen__tabs">
        <button className={`option-screen__tab ${tab === 'volume' ? 'active' : ''}`} onClick={() => setTab('volume')}>音量</button>
        <button className={`option-screen__tab ${tab === 'character' ? 'active' : ''}`} onClick={() => setTab('character')}>キャラクター</button>
      </div>

      {tab === 'volume' && (
        <div className="option-screen__content">
          <div className="option-screen__slider-group">
            <label>BGM</label>
            <input type="range" min="0" max="100" value={bgmVolume} onChange={handleBgmChange} className="option-screen__slider" />
            <span>{bgmVolume}%</span>
          </div>
          <div className="option-screen__slider-group">
            <label>SE</label>
            <input type="range" min="0" max="100" value={seVolume} onChange={handleSeChange} className="option-screen__slider" />
            <span>{seVolume}%</span>
          </div>
          <button className="btn btn--secondary" onClick={handleReset}>初期化</button>
        </div>
      )}

      {tab === 'character' && (
        <div className="option-screen__content">
          <div className="option-screen__char-grid">
            {allCharacters.map(c => {
              const isMet = metCharacters.includes(c.id)
              return (
                <div key={c.id} className="option-screen__char-card">
                  <div className={`option-screen__char-img ${!isMet ? 'option-screen__char-img--hidden' : ''}`}>
                    {isMet && c.image ? (
                      <img src={c.image} alt={c.fullName} />
                    ) : (
                      <div className="option-screen__char-silhouette" />
                    )}
                  </div>
                  <div className="option-screen__char-info">
                    {isMet ? (
                      <>
                        <div className="option-screen__char-name" style={{ color: c.color }}>{c.fullName}</div>
                        <div className="option-screen__char-desc">{c.type}</div>
                        <div className="option-screen__char-detail">{c.department} {c.year}年</div>
                      </>
                    ) : (
                      <div className="option-screen__char-name">？</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
