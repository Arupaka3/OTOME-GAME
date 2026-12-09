import { useState, useEffect, useCallback } from 'react'
import { useGameStore } from '../stores/gameStore'
import DialogBox from '../components/DialogBox'
import ChoicePanel from '../components/ChoicePanel'
import CharacterSprite from '../components/CharacterSprite'
import config from '../data/config.json'
import characterData from '../data/characters.json'

const storyModules = import.meta.glob('../data/story/*.json', { eager: true })

function loadStory(monthNum) {
  const monthConfig = config.months.find(m => m.month === monthNum)
  if (!monthConfig) return null
  const key = `../data/story/${monthConfig.file}.json`
  const mod = storyModules[key]
  return mod?.default || mod || null
}

function getCharacterImage(charId) {
  const target = characterData.targets.find(c => c.id === charId)
  if (target) return target.image
  const other = characterData.others.find(c => c.id === charId)
  if (other) return other.image
  return null
}

export default function GameScreen() {
  const store = useGameStore()
  const { currentMonth, currentSceneIndex, currentDialogueIndex, currentRoute } = store
  const playerName = `${store.playerLastName} ${store.playerFirstName}`

  const [story, setStory] = useState(null)
  const [filteredScenes, setFilteredScenes] = useState([])
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    const data = loadStory(currentMonth)
    if (!data) {
      setFinished(true)
      return
    }
    setStory(data)
    const scenes = data.scenes.filter(s => !s.route || s.route === currentRoute)
    setFilteredScenes(scenes)
  }, [currentMonth, currentRoute])

  const currentScene = filteredScenes[currentSceneIndex] || null
  const currentDialogue = currentScene?.dialogues?.[currentDialogueIndex] || null

  const bgKey = currentScene?.background || 'classroom'
  const bgConfig = config.backgrounds[bgKey] || { label: bgKey, color: '#64748b' }

  const characters = (currentScene?.characters || []).map(c => ({
    ...c,
    image: getCharacterImage(c.id),
  }))

  useEffect(() => {
    if (currentScene) {
      (currentScene.characters || []).forEach(c => {
        store.meetCharacter(c.id)
      })
    }
  }, [currentScene])

  const handleAdvance = useCallback(() => {
    if (!currentScene) return
    if (currentDialogue?.type === 'choice') return

    const nextDialogueIdx = currentDialogueIndex + 1
    if (nextDialogueIdx < currentScene.dialogues.length) {
      store.setDialogueIndex(nextDialogueIdx)
      return
    }

    const nextSceneIdx = currentSceneIndex + 1
    if (nextSceneIdx < filteredScenes.length) {
      store.setSceneIndex(nextSceneIdx)
      return
    }

    const monthConfig = config.months.find(m => m.month === currentMonth)
    const monthIdx = config.months.indexOf(monthConfig)
    if (monthIdx < config.months.length - 1) {
      store.advanceMonth()
    } else {
      setFinished(true)
    }
  }, [currentScene, currentDialogueIndex, currentSceneIndex, filteredScenes, currentMonth, store])

  const handleChoice = useCallback((choice) => {
    if (choice.setRoute) {
      store.setRoute(choice.setRoute)
    }
    if (choice.nextScene) {
      const allScenes = story?.scenes || []
      const idx = allScenes.findIndex(s => s.id === choice.nextScene)
      if (idx !== -1) {
        const newFiltered = allScenes.filter(s => !s.route || s.route === (choice.setRoute || currentRoute))
        setFilteredScenes(newFiltered)
        const filteredIdx = newFiltered.findIndex(s => s.id === choice.nextScene)
        if (filteredIdx !== -1) {
          store.setSceneIndex(filteredIdx)
        }
      }
    } else {
      store.advanceDialogue()
    }
  }, [story, currentRoute, store])

  if (finished) {
    return (
      <div className="game-screen">
        <div className="game-screen__bg" style={{ background: 'linear-gradient(135deg, #1e3a8a, #7c3aed)' }}>
          <div className="game-screen__bg-label">END</div>
        </div>
        <div className="game-screen__end-overlay">
          <h2>おわり</h2>
          <p>プレイしていただきありがとうございました。</p>
          <p>ストーリーは今後追加されます。</p>
          <button className="btn btn--primary" onClick={() => store.navigateTo('title')}>タイトルに戻る</button>
        </div>
      </div>
    )
  }

  const monthLabel = story?.monthName || `${currentMonth}月`
  const isChoice = currentDialogue?.type === 'choice'

  return (
    <div className="game-screen" onClick={!isChoice ? handleAdvance : undefined}>
      <div className="game-screen__bg" style={{ backgroundColor: bgConfig.color }}>
        <div className="game-screen__bg-label">{bgConfig.label}</div>
      </div>

      <div className="game-screen__month-indicator" onClick={e => e.stopPropagation()}>{monthLabel}</div>

      <button
        className="game-screen__option-btn"
        onClick={(e) => { e.stopPropagation(); store.navigateTo('options'); }}
        title="オプション"
      >
        ⚙
      </button>

      <div className="game-screen__characters">
        {characters.map((c, i) => (
          <CharacterSprite key={c.id || i} character={c} />
        ))}
      </div>

      {isChoice ? (
        <ChoicePanel choices={currentDialogue.choices} onSelect={handleChoice} />
      ) : (
        <DialogBox
          dialogue={currentDialogue}
          playerName={playerName}
          onAdvance={handleAdvance}
          onSave={() => store.navigateTo('save', { mode: 'save' })}
          onLoad={() => store.navigateTo('load', { mode: 'load' })}
          onTitle={() => store.navigateTo('title')}
        />
      )}
    </div>
  )
}
