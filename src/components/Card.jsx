function Card({ character, onClick }) {
  const characterName = character.name;
  const characterImage = character.image;
  return (
    <div className="Card flex flex-col" onClick={onClick}>
      <div className="card-image box-border size-50 flex flex-row">
        <img className="w-full h-full object-cover" src={characterImage} alt="" />
      </div>
      <div className="card-name py-5">{characterName}</div>
    </div>
  );
}
export default Card;
