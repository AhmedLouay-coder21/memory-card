import { useState } from "react";
import { characters } from "../data/data";
import RandomSelect from "./RandomSelect";

function GameStart({ win = 6 }) {
  const randomCharacters = [...characters].sort(() => Math.random() - 0.5).slice(0, win);
  const [score, setScore] = useState(0);
  const [SelectedList, setSelectedList] = useState([]);
  function handleSelectedList(name) {
    setSelectedList([...SelectedList, name]);
  }
  function handleScore() {
    setScore((prev) => prev + 1);
  }

  return (
    <div className="flex flex-col text-center gap-20">
      <RandomSelect
        list={randomCharacters}
        handleScore={handleScore}
        handleSelectedList={handleSelectedList}
      />
      <div className="Score">Score: {score}</div>
    </div>
  );
}
export default GameStart;
