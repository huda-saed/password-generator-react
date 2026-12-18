# Password Generator

A simple, modern password generator built with **React** and plain **CSS**.

## Features

- Generates random passwords using the browser's secure random generator
- Choose a length from 6 to 32 characters
- Include uppercase letters, lowercase letters, numbers, and special characters
- **Generate Password** button to create a new password
- **Copy Password** button to copy it to your clipboard
- Strength meter that updates as you change settings
- Responsive blue-and-white design for phones, tablets, and desktops

## Getting Started

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
# 1. Install the dependencies
npm install

# 2. Start the app
npm run dev
```

Open the link shown in your terminal (usually http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
password-generator/
├── index.html        # Page that loads the app
├── package.json      # Project info and dependencies
├── vite.config.js    # Vite settings
└── src/
    ├── main.jsx      # Starts React
    ├── App.jsx       # The whole app (logic + layout)
    └── App.css       # All the styling
```

## How It Works (in short)

1. `useState` stores the length, the selected options, and the password.
2. `generatePassword()` picks at least one character from each selected type, fills the rest randomly, then shuffles the result.
3. `useEffect` makes a new password whenever the length or options change.
4. The copy button uses `navigator.clipboard.writeText()`.

## Customizing

- **Colors:** edit the variables at the top of `src/App.css`.
- **Length range:** change `min` and `max` on the slider in `src/App.jsx`.
- **Special characters:** edit `CHARACTERS.symbols` in `src/App.jsx`.
