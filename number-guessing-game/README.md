# Number Guessing Game

A simple browser game: guess the secret number before you run out of tries.

## How to play

1. Pick a difficulty.
2. Type a guess and press **Enter** or click **Guess**.
3. The game tells you whether your guess is too high or too low.
4. The ruler at the top shrinks to show the numbers that are still possible.

| Difficulty | Range  | Tries |
|------------|--------|-------|
| Easy       | 1–50   | 10    |
| Normal     | 1–100  | 7     |
| Hard       | 1–500  | 9     |

Your best score for each difficulty is saved in your browser.

## Run locally

No build step needed. Open `index.html` in your browser.

## Tech

HTML, CSS and vanilla JavaScript.

## Play online (GitHub Pages)

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your game will be live at `https://<your-username>.github.io/<repo-name>/`.

## License

MIT
