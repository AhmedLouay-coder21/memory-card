import { useState } from "react";
import Button from "./Button";
import KeyboardNav from "./KeyboardNav";
import GameStart from "./GameStart";
// main menu should appear first, and on level choose n cards are chosen randomly
// easy level will make 6 cards appear, while medium makes 12 and hard makes all cards appear
const levels = [
  {
    key: 1,
    name: "Easy",
    win: 6,
  },
  {
    key: 2,
    name: "Medium",
    win: 12,
  },
  {
    key: 3,
    name: "Hard",
    win: 18,
  },
];
function MainMenu() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [win, setWin] = useState(6);

  const handleEnter = () => {
    setWin(levels[selectedIndex].win);
    setGameStarted(true);
  };

  const handleNavigation = (num) => {
    setSelectedIndex((prev) => Math.max(0, Math.min(2, prev + num)));
  };
  const onSelectLevel = (index) => {
    setWin(levels[index].win);
    setGameStarted(true);
  };

  if (gameStarted) {
    return <GameStart win={win} onMainMenu={() => setGameStarted(false)} />;
  }
  return (
    <div className="flex flex-col items-center">
      <div className="Logo">
        <img src="/assets/Logo/Lego_Ninjago_Logo.jpg" alt="" />
      </div>
      <div className="MainMenu flex flex-col">
        <KeyboardNav onNavigate={handleNavigation} onEnter={handleEnter}>
          {levels.map((level, index) => (
            <div key={level.key} className="flex items-center gap-3">
              <img
                src="/assets/KeyBoardCursor/Golden_Sword.png"
                alt=""
                className={`w-15 h-15 object-contain rotate-[110deg] ${
                  selectedIndex === index ? "visible" : "invisible"
                }`}
              />
              <Button key={level.key} name={level.name} onClick={() => onSelectLevel(index)} />
            </div>
          ))}
        </KeyboardNav>
      </div>
    </div>
  );
}
export default MainMenu;
