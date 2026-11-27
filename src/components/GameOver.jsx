import { useState } from "react";
import Button from "./Button";
import KeyboardNav from "./KeyboardNav";

function GameOver({ onRetry, onMainMenu }) {
  const gameOverCard = "/assets/Ninja_Never_Quit.gif";
  const [selectedIndex, setSelectedIndex] = useState(0);
  const handleClick = () => {
    window.open("https://github.com/AhmedLouay-coder21/memory-card");
  };

  const options = [
    { name: "Yes", action: onRetry },
    { name: "No", action: onMainMenu },
    { name: "Github Repo", action: handleClick },
  ];

  const handleNavigation = (num) => {
    setSelectedIndex((prev) => Math.max(0, Math.min(options.length - 1, prev + num)));
  };

  const handleEnter = () => {
    options[selectedIndex].action();
  };

  return (
    <div className="Card flex flex-col justify-center text-center w-auto size-full">
      <div className="nes-container is-rounded is-dark with-title">
        <p className="title">Game Over</p>
        <img className="w-full h-full object-cover mb-10" src={gameOverCard} alt="" />
        <p>Retry?</p>
        <KeyboardNav onNavigate={handleNavigation} onEnter={handleEnter}>
          <div className="flex flex-col items-center">
            {options.map((option, index) => (
              <div key={option.name} className="flex items-center justify-center mr-20">
                <img
                  src="/assets/Golden_Sword.png"
                  alt=""
                  className={`right-full mr-3 w-15 h-15 object-contain rotate-[110deg] ${
                    selectedIndex === index ? "visible" : "invisible"
                  }`}
                />
                <Button name={option.name} onClick={option.action} />
              </div>
            ))}
          </div>
        </KeyboardNav>
      </div>
    </div>
  );
}
export default GameOver;
