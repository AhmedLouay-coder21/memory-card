function Card({ character }) {
  return (
    <div className="Card flex flex-col">
      <div className="box-border size-80 mt-10 flex flex-row">
        <img className="w-full h-full object-cover" src={character.image} alt="" />
      </div>
      <div className="card-name text-white">{character.name}</div>
    </div>
  );
}
export default Card;
