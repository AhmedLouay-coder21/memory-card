# Ninjago Memory Card Game

![Lego Ninjago Logo](public/assets/Logo/Lego_Ninjago_Logo.jpg)

A React project for a Ninjago-themed memory card game. The game displays 18 character cards from locally bundled images and includes score tracking, difficulty levels, keyboard navigation, and win and game-over states.

![Ninjago Gallery](public/assets/Gallery/image.png)

## Contents

- [About](#about)
- [Gallery](#gallery)
- [Features](#features)
- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)

## About

This project follows [The Odin Project's Memory Card assignment](https://www.theodinproject.com/lessons/node-path-react-new-memory-card). It currently renders Ninjago character cards from local image assets, with a moving background and Shinobi-style typography.

## Gallery

View screenshots of the main menu, gameplay, game-over animations, and win animations in [gallery.md](gallery.md).

## Features

- [x] Reusable character and menu components
- [x] Shuffle the cards after each selection
- [x] Track selected and unselected characters during a game
- [x] Add multiple difficulty levels
- [x] Track current and best scores; reset the current score for a repeat selection
- [x] Detect a win when all characters are selected correctly without repetition, then reset the game
- [x] Add game over screen
- [x] Support keyboard navigation
- [x] Add win and game-over animations

## Built With

- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

### Installation

1. Clone the repository and open its directory:

   ```sh
   git clone https://github.com/AhmedLouay-coder21/memory-card.git
   cd memory-card
   ```

2. Install dependencies:

   ```sh
   pnpm install
   ```

## Usage

Start the local development server:

```sh
pnpm dev
```

Use the local URL printed in the terminal to open the app. The project also provides these commands:

```sh
pnpm build    # Create a production build
pnpm preview  # Preview the production build
pnpm lint     # Run the project linter
```

## Project Structure

```text
public/
  assets/
    Background/      Animated game background
    Characters/      Character gallery images
    GameOver_gifs/   Game-over animations
    KeyBoardCursor/  Keyboard navigation cursor
    Win_gifs/        Win animations
    favico/          Favicon image
  fonts/             Shinobi font
src/
  components/         Reusable UI and game components
  data/
    data.js           Character names and image paths
  App.jsx             Application entry component
  index.css           Tailwind import and page styling
  main.jsx            React application bootstrap
```
