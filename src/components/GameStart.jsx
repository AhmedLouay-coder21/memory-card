import { useState } from "react";
import { characters } from "../data/data";
import RandomSelect from "./RandomSelect";
import GameOver from "./GameOver";
import Win from "./Win";
import { useEffect } from "react";

function GameStart({ win = 6, onMainMenu }) {
  const [randomCharacters, setRandomCharacters] = useState(() =>
    [...characters].sort(() => Math.random() - 0.5).slice(0, win),
  );
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const savedBestScore = localStorage.getItem("bestScore");
    return savedBestScore || 0;
  });
  useEffect(() => {
    localStorage.setItem("bestScore", bestScore);
  }, [bestScore]);
  const [SelectedList, setSelectedList] = useState([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isWin, setIsWin] = useState(false);

  function handleSelectedList(name) {
    if (SelectedList.includes(name)) {
      setIsGameOver(true);
      if (score > bestScore) {
        setBestScore(score);
      }
    }
    if (SelectedList.length + 1 == randomCharacters.length) {
      setIsWin(true);
      if (score > bestScore) {
        setBestScore(score);
      }
    }
    setSelectedList([...SelectedList, name]);
  }
  function handleScore(newScore = 1) {
    setScore((prev) => prev + newScore);
  }
  function handleRetry() {
    setRandomCharacters([...characters].sort(() => Math.random() - 0.5).slice(0, win));
    setScore(0);
    setSelectedList([]);
    setIsGameOver(false);
    setIsWin(false);
  }
  if (isGameOver) {
    return <GameOver onRetry={handleRetry} onMainMenu={onMainMenu} />;
  }
  if (isWin) {
    return <Win onRetry={handleRetry} onMainMenu={onMainMenu} />;
  }

  return (
    <div className="flex flex-col mt-10 text-center gap-20">
      <div className="Score text-[20px] top-0 right-0 left-0">Score: {score}</div>
      <div className="Score text-[20px] top-0 right-0 left-0">bestScore: {bestScore}</div>
      <RandomSelect
        list={randomCharacters}
        handleScore={handleScore}
        handleSelectedList={handleSelectedList}
      />
    </div>
  );
}
export default GameStart;
