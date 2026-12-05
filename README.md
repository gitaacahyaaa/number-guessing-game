# 🎯 Number Guessing Game

A soft, neumorphic number guessing game that runs right in your browser. Guess the secret number before you run out of tries.

**[▶ Play it live](https://USERNAME.github.io/number-guessing-game/)**

## Features

- Three difficulty levels
- Instant "too high" or "too low" feedback
- A range bar that shrinks as you narrow down the possible numbers
- Guess history with direction arrows
- Best score saved per difficulty in your browser
- Neumorphism design with the soft Nunito font
- Responsive layout and keyboard friendly (press **Enter** to guess)

## How to play

1. Pick a difficulty.
2. Type a number and press **Enter** or click **Guess**.
3. Use the hints and the range bar to get closer to the secret number.
4. Guess it before you run out of attempts.

| Difficulty | Range | Attempts |
|------------|-------|----------|
| Easy       | 1–50  | 10       |
| Normal     | 1–100 | 7        |
| Hard       | 1–500 | 9        |

## Run locally

No installation or build step needed.

```bash
git clone https://github.com/USERNAME/number-guessing-game.git
cd number-guessing-game
```

Then open `index.html` in your browser.

## Project structure

```text
number-guessing-game/
├── index.html    # Page structure
├── style.css     # Neumorphism styling
├── script.js     # Game logic
├── README.md
├── LICENSE
└── .gitignore
```

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- [Nunito](https://fonts.google.com/specimen/Nunito) via Google Fonts

## Deploy with GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute, your game will be live at `https://USERNAME.github.io/number-guessing-game/`.

## License

This project is licensed under the [MIT License](LICENSE).
