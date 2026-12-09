# X — Words become codes.

A simple, responsive website that converts English text into a numeric secret code and decodes it back.

## Code rules

- A = 01, B = 02, C = 03 ... Z = 26
- Space = 00
- Each character uses exactly two digits.

Example:
- `ABC` → `010203`
- `HELLO` → `0805121215`
- `HI YOU` → `080900252115`

## Features

- Text to Secret Code
- Secret Code to Text
- Paste, Copy, and Clear buttons
- Responsive layout for mobile and desktop
- No framework or build step required

## Run locally

Open `index.html` in a browser.

## GitHub Pages

1. Push `index.html`, `style.css`, and `script.js` to your GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select your branch (usually `main`) and folder `/ (root)`.
5. Save. GitHub will provide your website URL.

Only English letters and spaces are supported in this first version. Other characters are intentionally rejected.
