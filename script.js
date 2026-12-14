const CHARACTER_SETS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "~`!@#$%^&*()_-+={[}]|:;\"<,>.?/",
};
const LOOKALIKES = "0Oo1lI|";

const form = document.querySelector("[data-form]");
const slider = document.querySelector("#length");
const lengthNumber = document.querySelector("[data-length-number]");
const lookalikesCheck = document.querySelector("#lookalikes");
const passwordOutput = document.querySelector("[data-password]");
const meter = document.querySelector("[data-meter]");
const strengthText = document.querySelector("[data-strength]");
const copyButton = document.querySelector("[data-copy]");
const copyLabel = document.querySelector("[data-copy-label]");
const generateButton = document.querySelector("[data-generate]");

let password = "";
let copyTimer;

// A random whole number from 0 to max - 1, using the browser's secure generator.
// Values above the last full multiple of max are thrown away, so none is favoured.
const randomIndex = (max) => {
    const limit = Math.floor(2 ** 32 / max) * max;
    const buffer = new Uint32Array(1);
    do {
        crypto.getRandomValues(buffer);
    } while (buffer[0] >= limit);
    return buffer[0] % max;
};

const pick = (characters) => characters[randomIndex(characters.length)];

const selectedSets = () =>
    Object.entries(CHARACTER_SETS)
        .filter(([id]) => document.getElementById(id).checked)
        .map(([, characters]) =>
            lookalikesCheck.checked
                ? [...characters].filter((character) => !LOOKALIKES.includes(character)).join("")
                : characters
        );

const createPassword = (length, sets) => {
    const pool = sets.join("");

    // One character from each chosen type, then the rest from all of them
    const characters = sets.map(pick);
    while (characters.length < length) {
        characters.push(pick(pool));
    }

    // Shuffle, so the first characters don't always follow the same pattern
    for (let i = characters.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [characters[i], characters[j]] = [characters[j], characters[i]];
    }
    return characters.join("");
};

// Strength depends on how many passwords are possible: length x log2(pool size)
const rateStrength = (length, poolSize) => {
    const bits = length * Math.log2(poolSize);
    if (bits < 50) return { level: 1, label: "Weak" };
    if (bits < 70) return { level: 2, label: "Fair" };
    if (bits < 100) return { level: 3, label: "Strong" };
    return { level: 4, label: "Very strong" };
};

// Numbers and symbols get their own colour, which makes a password easier to read
const showPassword = () => {
    const characters = [...password].map((character) => {
        const span = document.createElement("span");
        span.textContent = character;
        if (/[0-9]/.test(character)) span.className = "digit";
        else if (!/[a-z]/i.test(character)) span.className = "symbol";
        return span;
    });
    passwordOutput.replaceChildren(...characters);
};

const resetCopyButton = () => {
    clearTimeout(copyTimer);
    copyLabel.textContent = "Copy";
};

const update = () => {
    const length = Number(slider.value);
    lengthNumber.textContent = length;
    slider.style.setProperty("--fill", `${((length - slider.min) / (slider.max - slider.min)) * 100}%`);
    resetCopyButton();

    const sets = selectedSets();
    const nothingSelected = sets.length === 0;
    generateButton.disabled = nothingSelected;
    copyButton.disabled = nothingSelected;
    passwordOutput.classList.toggle("message", nothingSelected);

    if (nothingSelected) {
        password = "";
        passwordOutput.textContent = "Tick at least one type of character";
        meter.dataset.level = 0;
        strengthText.textContent = "";
        return;
    }

    password = createPassword(length, sets);
    showPassword();

    const { level, label } = rateStrength(length, sets.join("").length);
    meter.dataset.level = level;
    strengthText.textContent = label;
};

// A new password whenever an option changes, or the button is pressed
form.addEventListener("input", update);
form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
});

copyButton.addEventListener("click", async () => {
    clearTimeout(copyTimer);
    try {
        await navigator.clipboard.writeText(password);
        copyLabel.textContent = "Copied";
    } catch {
        // If the browser blocks copying, select the password so it can be copied by hand
        window.getSelection().selectAllChildren(passwordOutput);
        copyLabel.textContent = "Now press copy";
    }
    copyTimer = setTimeout(resetCopyButton, 2500);
});

update();
