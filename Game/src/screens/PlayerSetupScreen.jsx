import { useState } from 'react'
import { useGameStore } from '../stores/gameStore'

const BLOOD_TYPES = ['A', 'B', 'O', 'AB']
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1)

export default function PlayerSetupScreen() {
  const store = useGameStore()
  const [lastName, setLastName] = useState(store.playerLastName)
  const [firstName, setFirstName] = useState(store.playerFirstName)
  const [bloodType, setBloodType] = useState(store.playerBloodType)
  const [birthMonth, setBirthMonth] = useState(8)
  const [birthDay, setBirthDay] = useState(12)

  function handleStart() {
    store.setPlayerInfo({
      playerLastName: lastName || '鈴木',
      playerFirstName: firstName || '春香',
      playerBloodType: bloodType,
      playerBirthday: `${birthMonth}月${birthDay}日`,
    })
    store.startNewGame()
  }

  return (
    <div className="setup-screen">
      <div className="setup-screen__card">
        <h2 className="setup-screen__title">プレイヤー設定</h2>

        <div className="setup-screen__field">
          <label>名前</label>
          <div className="setup-screen__name-row">
            <input
              type="text"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              placeholder="姓"
              className="setup-screen__input"
            />
            <input
              type="text"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              placeholder="名"
              className="setup-screen__input"
            />
          </div>
        </div>

        <div className="setup-screen__field">
          <label>血液型</label>
          <div className="setup-screen__blood-row">
            {BLOOD_TYPES.map(bt => (
              <button
                key={bt}
                className={`setup-screen__blood-btn ${bloodType === bt ? 'active' : ''}`}
                onClick={() => setBloodType(bt)}
              >
                {bt}型
              </button>
            ))}
          </div>
        </div>

        <div className="setup-screen__field">
          <label>誕生日</label>
          <div className="setup-screen__birthday-row">
            <select value={birthMonth} onChange={e => setBirthMonth(Number(e.target.value))} className="setup-screen__select">
              {MONTHS.map(m => <option key={m} value={m}>{m}月</option>)}
            </select>
            <select value={birthDay} onChange={e => setBirthDay(Number(e.target.value))} className="setup-screen__select">
              {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>{d}日</option>
              ))}
            </select>
          </div>
        </div>

        <div className="setup-screen__preview">
          <p>{lastName} {firstName}　{bloodType}型　{birthMonth}月{birthDay}日生まれ</p>
        </div>

        <div className="setup-screen__actions">
          <button className="btn btn--secondary" onClick={() => store.navigateTo('title')}>戻る</button>
          <button className="btn btn--primary" onClick={handleStart}>ゲーム開始</button>
        </div>
      </div>
    </div>
  )
}
