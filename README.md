# Ninjago Memory Card Game

A React project for a Ninjago-themed memory card game. The current version displays 18 character cards using locally bundled images; gameplay features are still in progress.

## Contents

- [About](#about)
- [Features](#features)
- [Built With](#built-with)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)

## About

This project follows [The Odin Project's Memory Card assignment](https://www.theodinproject.com/lessons/node-path-react-new-memory-card). It currently renders Ninjago character cards from local image assets, with a moving background and Shinobi-style typography.

## Features

- [x] Reusable character card component
- [x] Shuffle the cards after each selection
- [x] Track selected and unselected characters during a game
- [x] Add multiple difficulty levels
- [ ] Track current and best scores; reset the current score for a repeat selection
- [x] Detect a win when all characters are selected correctly without repetition, then reset the game
- [x] Add game over screen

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
  assets/       Character images and animated background
  fonts/        Shinobi font
src/
  components/   Reusable character card
  data/         Character names and image paths
  App.jsx       Gallery layout
  index.css     Tailwind import and page styling
```
