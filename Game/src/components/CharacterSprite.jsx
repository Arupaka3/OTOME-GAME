export default function CharacterSprite({ character }) {
  if (!character) return null

  const positionStyle = {
    left: character.position === 'left' ? '15%' : character.position === 'right' ? '65%' : '40%',
  }

  return (
    <div className="character-sprite" style={positionStyle}>
      {character.image ? (
        <img src={character.image} alt={character.id} className="character-sprite__img" />
      ) : (
        <div className="character-sprite__placeholder">
          <div className="character-sprite__silhouette" />
        </div>
      )}
    </div>
  )
}
