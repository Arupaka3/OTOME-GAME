import characters from '../data/characters.json'

const charMap = {}
charMap[characters.protagonist.id] = { name: null, color: '#f472b6' }
characters.targets.forEach(c => { charMap[c.id] = { name: c.fullName, color: c.color } })
characters.others.forEach(c => { charMap[c.id] = { name: c.fullName, color: c.color } })

export default function DialogBox({ dialogue, playerName, onAdvance, onSave, onLoad, onTitle }) {
  if (!dialogue) return null

  const isNarration = dialogue.type === 'narration'
  let speakerName = ''
  let speakerColor = '#f8fafc'

  if (!isNarration && dialogue.speaker) {
    if (dialogue.speaker === 'haruka') {
      speakerName = playerName
      speakerColor = '#f472b6'
    } else {
      const info = charMap[dialogue.speaker]
      if (info) {
        speakerName = info.name
        speakerColor = info.color
      }
    }
  }

  return (
    <div className="dialog-box" onClick={onAdvance}>
      {speakerName && (
        <div className="dialog-box__speaker" style={{ color: speakerColor }}>
          {speakerName}
        </div>
      )}
      <div className={`dialog-box__text ${isNarration ? 'dialog-box__text--narration' : ''}`}>
        {dialogue.text}
      </div>
      <div className="dialog-box__controls" onClick={e => e.stopPropagation()}>
        <button className="dialog-box__btn" onClick={onSave}>セーブ</button>
        <button className="dialog-box__btn" onClick={onLoad}>ロード</button>
        <button className="dialog-box__btn" onClick={onTitle}>タイトルに戻る</button>
      </div>
      <div className="dialog-box__indicator">▼</div>
    </div>
  )
}
