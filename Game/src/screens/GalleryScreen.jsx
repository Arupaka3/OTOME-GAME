import { useGameStore } from '../stores/gameStore'

const TOTAL_SLOTS = 12

export default function GalleryScreen() {
  const navigateTo = useGameStore(s => s.navigateTo)
  const unlockedGallery = useGameStore(s => s.unlockedGallery)

  const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => {
    const unlocked = unlockedGallery.includes(i)
    return { index: i, unlocked }
  })

  return (
    <div className="gallery-screen">
      <div className="gallery-screen__header">
        <h2>ギャラリー</h2>
        <button className="btn btn--secondary btn--small" onClick={() => navigateTo('title')}>戻る</button>
      </div>

      <div className="gallery-screen__grid">
        {slots.map(s => (
          <div key={s.index} className={`gallery-slot ${s.unlocked ? 'gallery-slot--unlocked' : 'gallery-slot--locked'}`}>
            {s.unlocked ? (
              <img src={`/assets/images/gallery/cg_${s.index}.png`} alt={`CG ${s.index + 1}`} className="gallery-slot__img" />
            ) : (
              <span className="gallery-slot__lock">？</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
