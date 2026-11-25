import Card from "./components/Card";
import { characters } from "./data/data";

function App() {
  return (
    <div className="flex flex-wrap justify-center text-center gap-4">
      {characters.map((character) => (
        <Card character={character} key={character.name} />
      ))}
    </div>
  );
}

export default App;
