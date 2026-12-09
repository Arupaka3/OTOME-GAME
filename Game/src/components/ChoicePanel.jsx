export default function ChoicePanel({ choices, onSelect }) {
  if (!choices || choices.length === 0) return null

  return (
    <div className="choice-panel">
      <div className="choice-panel__overlay" />
      <div className="choice-panel__container">
        {choices.map((choice, i) => (
          <button
            key={i}
            className="choice-panel__btn"
            onClick={() => onSelect(choice)}
          >
            {choice.text}
          </button>
        ))}
      </div>
    </div>
  )
}
