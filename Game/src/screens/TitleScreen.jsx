import { useGameStore } from '../stores/gameStore'
import { hasSaveData, getLatestSave } from '../utils/saveManager'
import config from '../data/config.json'

export default function TitleScreen() {
  const navigateTo = useGameStore(s => s.navigateTo)
  const loadState = useGameStore(s => s.loadState)
  const hasData = hasSaveData()

  function handleNewGame() {
    navigateTo('setup')
  }

  function handleContinue() {
    const latest = getLatestSave()
    if (latest) {
      loadState(latest.data)
    }
  }

  function handleLoad() {
    navigateTo('load', { mode: 'load' })
  }

  return (
    <div className="title-screen">
      <div className="title-screen__bg">
        <img src="/assets/images/ui/title_bg.png" alt="" className="title-screen__bg-img" />
      </div>
      <div className="title-screen__content">
        <div className="title-screen__logo">
          <h1 className="title-screen__title">{config.gameTitle}</h1>
          <p className="title-screen__subtitle">{config.gameSubtitle}</p>
        </div>
        <nav className="title-screen__menu">
          <button className="title-menu__btn" onClick={handleNewGame}>ニューゲーム</button>
          <button className="title-menu__btn" onClick={handleContinue} disabled={!hasData}>続きから</button>
          <button className="title-menu__btn" onClick={handleLoad}>ロードゲーム</button>
          <button className="title-menu__btn" onClick={() => navigateTo('gallery')}>ギャラリー</button>
          <button className="title-menu__btn" onClick={() => navigateTo('options')}>オプション</button>
          <button className="title-menu__btn" onClick={() => navigateTo('help')}>ヘルプ</button>
        </nav>
      </div>
    </div>
  )
}
