import GameResult from "./GameResult";

function GameOver({ onRetry, onMainMenu }) {
  const images = [
    "/assets/GameOver_gifs/Lego_Ninjago_No_GIF.gif",
    "/assets/GameOver_gifs/Ninja_Never_Quit.gif",
  ];
  const handleClick = () => {
    window.open(
      "https://github.com/AhmedLouay-coder21/memory-card",
      "_blank",
      "noopener,noreferrer",
    );
  };

  const options = [
    { name: "Yes", action: onRetry },
    { name: "No", action: onMainMenu },
    { name: "Github Repo", action: handleClick },
  ];

  return <GameResult title="Game Over" images={images} message="Retry?" options={options} />;
}

export default GameOver;
