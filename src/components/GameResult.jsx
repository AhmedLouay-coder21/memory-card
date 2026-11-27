import { useState } from "react";
import Button from "./Button";
import KeyboardNav from "./KeyboardNav";

function GameResult({ title, images, message, options }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [image] = useState(() => images[Math.floor(Math.random() * images.length)]);

  const handleNavigation = (num) => {
    setSelectedIndex((prev) => Math.max(0, Math.min(options.length - 1, prev + num)));
  };

  const handleEnter = () => {
    options[selectedIndex].action();
  };

  return (
    <div className="Card flex flex-col justify-center text-center w-auto size-full">
      <div className="nes-container is-rounded is-dark with-title">
        <p className="title">{title}</p>
        <img className="w-full h-full object-cover mb-10" src={image} alt="" />
        {message && <p>{message}</p>}
        <KeyboardNav onNavigate={handleNavigation} onEnter={handleEnter}>
          <div className="flex flex-col items-center">
            {options.map((option, index) => (
              <div key={option.name} className="flex items-center justify-center mr-20">
                <img
                  src="/assets/KeyBoardCursor/Golden_Sword.png"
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

export default GameResult;
