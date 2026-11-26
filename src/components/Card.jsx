function Card({ character, onClick }) {
  return (
    <div className="Card flex flex-col" onClick={onClick}>
      <div className="card-image box-border size-80 mt-10 flex flex-row">
        <img className="w-full h-full object-cover" src={character.image} alt="" />
      </div>
      <div className="card-name text-white">{character.name}</div>
    </div>
  );
}
export default Card;
