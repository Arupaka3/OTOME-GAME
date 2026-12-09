import { create } from 'zustand'

const initialPlayerState = {
  playerLastName: '佐藤',
  playerFirstName: '春香',
  playerBloodType: 'A',
  playerBirthday: '8月12日',
}

const initialGameState = {
  currentMonth: 4,
  currentSceneIndex: 0,
  currentDialogueIndex: 0,
  currentRoute: null,
  unlockedGallery: [],
  metCharacters: [],
  bgmVolume: 70,
  seVolume: 70,
}

export const useGameStore = create((set, get) => ({
  currentScreen: 'title',
  previousScreen: null,
  saveLoadMode: 'save',

  ...initialPlayerState,
  ...initialGameState,

  navigateTo(screen, opts = {}) {
    set(state => ({
      previousScreen: opts.keepPrevious ? state.previousScreen : state.currentScreen,
      currentScreen: screen,
      ...(opts.mode ? { saveLoadMode: opts.mode } : {}),
    }))
  },

  goBack() {
    set(state => ({
      currentScreen: state.previousScreen || 'title',
      previousScreen: null,
    }))
  },

  setPlayerInfo(info) {
    set(info)
  },

  startNewGame() {
    set({
      ...initialGameState,
      currentScreen: 'game',
    })
  },

  setDialogueIndex(index) {
    set({ currentDialogueIndex: index })
  },

  advanceDialogue() {
    set(state => ({ currentDialogueIndex: state.currentDialogueIndex + 1 }))
  },

  setSceneIndex(index) {
    set({ currentSceneIndex: index, currentDialogueIndex: 0 })
  },

  advanceScene() {
    set(state => ({
      currentSceneIndex: state.currentSceneIndex + 1,
      currentDialogueIndex: 0,
    }))
  },

  advanceMonth() {
    set(state => ({
      currentMonth: state.currentMonth + 1,
      currentSceneIndex: 0,
      currentDialogueIndex: 0,
    }))
  },

  setRoute(route) {
    set({ currentRoute: route })
  },

  jumpToScene(sceneId, scenes) {
    const idx = scenes.findIndex(s => s.id === sceneId)
    if (idx !== -1) {
      set({ currentSceneIndex: idx, currentDialogueIndex: 0 })
    }
  },

  unlockGallery(id) {
    set(state => {
      if (state.unlockedGallery.includes(id)) return state
      return { unlockedGallery: [...state.unlockedGallery, id] }
    })
  },

  meetCharacter(id) {
    set(state => {
      if (state.metCharacters.includes(id)) return state
      return { metCharacters: [...state.metCharacters, id] }
    })
  },

  setVolume(type, value) {
    set(type === 'bgm' ? { bgmVolume: value } : { seVolume: value })
  },

  resetVolume() {
    set({ bgmVolume: 70, seVolume: 70 })
  },

  getSerializableState() {
    const s = get()
    return {
      playerLastName: s.playerLastName,
      playerFirstName: s.playerFirstName,
      playerBloodType: s.playerBloodType,
      playerBirthday: s.playerBirthday,
      currentMonth: s.currentMonth,
      currentSceneIndex: s.currentSceneIndex,
      currentDialogueIndex: s.currentDialogueIndex,
      currentRoute: s.currentRoute,
      unlockedGallery: s.unlockedGallery,
      metCharacters: s.metCharacters,
      bgmVolume: s.bgmVolume,
      seVolume: s.seVolume,
    }
  },

  loadState(data) {
    set({
      ...data,
      currentScreen: 'game',
    })
  },
}))
