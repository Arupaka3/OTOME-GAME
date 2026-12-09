let bgmAudio = null
let bgmVolume = 0.7
let seVolume = 0.7

export function setBgmVolume(v) {
  bgmVolume = v / 100
  if (bgmAudio) bgmAudio.volume = bgmVolume
}

export function setSeVolume(v) {
  seVolume = v / 100
}

export function playBgm(src) {
  if (!src) return
  stopBgm()
  try {
    bgmAudio = new Audio(src)
    bgmAudio.loop = true
    bgmAudio.volume = bgmVolume
    bgmAudio.play().catch(() => {})
  } catch {}
}

export function stopBgm() {
  if (bgmAudio) {
    bgmAudio.pause()
    bgmAudio.currentTime = 0
    bgmAudio = null
  }
}

export function playSe(src) {
  if (!src) return
  try {
    const se = new Audio(src)
    se.volume = seVolume
    se.play().catch(() => {})
  } catch {}
}
