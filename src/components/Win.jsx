import GameResult from "./GameResult";

function Win({ onRetry, onMainMenu }) {
  const images = [
    "/assets/Win_gifs/Kai_Dungeon.gif",
    "/assets/Win_gifs/Lloyd_Movie.gif",
    "/assets/Win_gifs/Ninjago_Epic.gif",
    "/assets/Win_gifs/Zane_Sweet.gif",
  ];
  const handleClick = () => {
    window.open(
      "https://github.com/AhmedLouay-coder21/memory-card",
      "_blank",
      "noopener,noreferrer",
    );
  };

  const options = [
    { name: "Play Again", action: onRetry },
    { name: "Quit", action: onMainMenu },
    { name: "Github Repo", action: handleClick },
  ];

  return <GameResult title="You Won!" images={images} options={options} />;
}

export default Win;
