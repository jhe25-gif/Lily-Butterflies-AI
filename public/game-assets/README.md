# Train Pip! game assets

This folder is the public asset directory for Chapter 1's Train Pip game.

Upload the extracted files from train_pip_github_assets.zip into this folder, preserving these subfolders:

- characters/ (Lily and Pip PNG cutouts)
- insects/ (butterfly and moth PNG cutouts)
- ui/ (buttons, cards, and decorations)
- garden_background_reference.jpg

For example, public/game-assets/characters/lily_standing.png will be available to the game as /game-assets/characters/lily_standing.png.

Important: the asset ZIP cannot be uploaded as a single archive for use by the Vite website. Extract and upload the image files. The current Chapter 1 Game.jsx still uses inline SVG and CSS art; integrating these images requires updating Game.jsx and CSS.
