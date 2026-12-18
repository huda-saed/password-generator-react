import { useState, useEffect } from "react";

// The characters each option adds to the password
const CHARACTERS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};

// Labels shown next to each checkbox
const OPTIONS = [
  { key: "uppercase", label: "Uppercase letters", example: "A–Z" },
  { key: "lowercase", label: "Lowercase letters", example: "a–z" },
  { key: "numbers", label: "Numbers", example: "0–9" },
  { key: "symbols", label: "Special characters", example: "!@#$" },
];

// Picks a random whole number from 0 to max - 1.
// crypto.getRandomValues is safer than Math.random for passwords.
function randomInt(max) {
  const limit = Math.floor(4294967296 / max) * max; // avoids bias
  const array = new Uint32Array(1);
  do {
    crypto.getRandomValues(array);
  } while (array[0] >= limit);
  return array[0] % max;
}

function generatePassword(length, options) {
  const selected = OPTIONS.filter((o) => options[o.key]).map((o) => CHARACTERS[o.key]);
  if (selected.length === 0) return "";

  const allCharacters = selected.join("");
  const result = [];

  // Step 1: make sure the password has at least one character of each chosen type
  selected.forEach((group) => {
    result.push(group[randomInt(group.length)]);
  });

  // Step 2: fill the rest with random characters from all chosen types
  while (result.length < length) {
    result.push(allCharacters[randomInt(allCharacters.length)]);
  }

  // Step 3: shuffle so the guaranteed characters aren't always at the start
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.slice(0, length).join("");
}

// Gives the password a simple strength score based on length and variety
function getStrength(length, typeCount) {
  const score = length + typeCount * 4;
  if (score < 18) return { label: "Weak", level: 1 };
  if (score < 26) return { label: "Fair", level: 2 };
  if (score < 34) return { label: "Strong", level: 3 };
  return { label: "Very strong", level: 4 };
}

export default function App() {
  const [length, setLength] = useState(14);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedCount = OPTIONS.filter((o) => options[o.key]).length;
  const strength = getStrength(length, selectedCount);

  // Make a new password
  function handleGenerate() {
    setPassword(generatePassword(length, options));
    setCopied(false);
  }

  // Copy the password to the clipboard
  async function handleCopy() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("textarea");
      input.value = password;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // Turn one option on or off
  function handleToggle(key) {
    setOptions((previous) => ({ ...previous, [key]: !previous[key] }));
  }

  // Create a new password whenever the length or options change
  useEffect(() => {
    handleGenerate();
  }, [length, options]);

  return (
    <main className="page">
      <section className="card">
        <h1>Password Generator</h1>
        <p className="subtitle">Create a strong, random password in one click.</p>

        {/* Password display + copy button */}
        <div className="output">
          <output className="password" aria-live="polite">
            {password || "Select at least one option"}
          </output>
          <button
            className={`copy-button ${copied ? "copied" : ""}`}
            onClick={handleCopy}
            disabled={!password}
          >
            {copied ? "Copied!" : "Copy Password"}
          </button>
        </div>

        {/* Strength meter */}
        <div className="strength" aria-label={`Password strength: ${strength.label}`}>
          <div className="strength-bars">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className={`bar ${bar <= strength.level ? `filled level-${strength.level}` : ""}`}
              />
            ))}
          </div>
          <span className="strength-label">{strength.label}</span>
        </div>

        {/* Length slider */}
        <div className="setting">
          <div className="setting-header">
            <label htmlFor="length">Password length</label>
            <span className="length-value">{length}</span>
          </div>
          <input
            id="length"
            type="range"
            min="6"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <div className="range-scale">
            <span>6</span>
            <span>32</span>
          </div>
        </div>

        {/* Character options */}
        <div className="options">
          {OPTIONS.map((option) => {
            const isOn = options[option.key];
            // Don't allow the last checked option to be turned off
            const isLastOne = isOn && selectedCount === 1;
            return (
              <label key={option.key} className={`option ${isOn ? "on" : ""}`}>
                <input
                  type="checkbox"
                  checked={isOn}
                  disabled={isLastOne}
                  onChange={() => handleToggle(option.key)}
                />
                <span className="option-text">{option.label}</span>
                <span className="option-example">{option.example}</span>
              </label>
            );
          })}
        </div>

        <button className="generate-button" onClick={handleGenerate}>
          Generate Password
        </button>
      </section>
    </main>
  );
}
