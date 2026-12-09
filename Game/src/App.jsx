import { useGameStore } from './stores/gameStore'
import TitleScreen from './screens/TitleScreen'
import PlayerSetupScreen from './screens/PlayerSetupScreen'
import GameScreen from './screens/GameScreen'
import SaveLoadScreen from './screens/SaveLoadScreen'
import GalleryScreen from './screens/GalleryScreen'
import OptionScreen from './screens/OptionScreen'
import HelpScreen from './screens/HelpScreen'

export default function App() {
  const currentScreen = useGameStore(s => s.currentScreen)

  const screens = {
    title: TitleScreen,
    setup: PlayerSetupScreen,
    game: GameScreen,
    save: SaveLoadScreen,
    load: SaveLoadScreen,
    gallery: GalleryScreen,
    options: OptionScreen,
    help: HelpScreen,
  }

  const Screen = screens[currentScreen] || TitleScreen

  return (
    <div className="app">
      <Screen />
    </div>
  )
}
