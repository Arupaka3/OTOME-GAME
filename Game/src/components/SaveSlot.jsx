export default function SaveSlot({ slot, index, onClick }) {
  const isEmpty = !slot
  const label = isEmpty ? '' : slot.label
  const time = isEmpty ? '' : new Date(slot.timestamp).toLocaleString('ja-JP')

  return (
    <button className={`save-slot ${isEmpty ? 'save-slot--empty' : 'save-slot--used'}`} onClick={() => onClick(index)}>
      <div className="save-slot__number">SLOT {index + 1}</div>
      {isEmpty ? (
        <div className="save-slot__empty-label">Empty</div>
      ) : (
        <>
          <div className="save-slot__label">{label}</div>
          <div className="save-slot__time">{time}</div>
        </>
      )}
    </button>
  )
}
