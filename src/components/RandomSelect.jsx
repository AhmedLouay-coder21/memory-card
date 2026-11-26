import Card from "./Card";

function RandomSelect({ list, handleScore, handleSelectedList }) {
  const charactersBatch = [...list].sort(() => Math.random() - 0.5).slice(0, list.length / 2);
  const handleCLick = (name) => {
    handleSelectedList(name);
    handleScore();
  };
  return (
    <div className="flex flex-wrap justify-center text-center gap-4">
      {charactersBatch.map((character) => (
        <Card
          character={character}
          key={character.name}
          onClick={() => handleCLick(character.name)}
        />
      ))}
    </div>
  );
}
export default RandomSelect;
