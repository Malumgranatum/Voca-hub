const buttons = document.querySelectorAll("nav button");
const screens = document.querySelectorAll(".screen");

function show(id) {
    screens.forEach((s) => s.classList.toggle("active", s.id === id));
}

buttons.forEach((b) => {
    b.addEventListener("click", () => show(b.dataset.screen));
});

const words = [];
const form = document.querySelector("#add-form");
const wordList = document.querySelector("#word-list");
const koreanInput = document.querySelector("#korean");
const japaneseInput = document.querySelector("japanese");

const patterns = {
  ko: /^[\p{Script=Hangul}\s\p{N}\p{P}~]+$/u,
  ja: /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}\p{Script=Latin}\p{Script=Hangul}ー\s\p{N}\p{P}~]+$/u,
  en: /^[\p{Script=Latin}\s\p{N}\p{P}~]+$/u,
};

const languageNames = {
    ko: "ハングル",
    ja: "日本語(ひらがな・カタカナ・漢字・アルファベット・ハングル)",
    en: "アルファベット",
};

function watchLanguage(input, type){
    const check = () => {
        const ok = input.value === "" || patterns[type].test(input.value);
        const message = ok ? "" : `${languageNames[type]}で入力してください`;
        input.setCustomValidity(message);
        input.nextElementSibling.textContent = message;
    };
    input.addEventListener("input", (event) => {
        if (!event.isComposing) check();
    });
    input.addEventListener("compositioned", check);
    input.addEventListener("change", check);
}

watchLanguage(koreanInput, "ko");
watchLanguage(japaneseInput, "ja");

function render() {
    wordList.innerHTML = "";
    words.forEach((w) => {
        const li = document.createElement("li");
        li.textContent = `${w.korean}(${w.japanese}) ${w.pos}`;
        wordList.appendChild(li);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const word = {
        korean: koreanInput.value.trim(),
        japanese: japaneseInput.value.trim(),
        pos: document.querySelector("#pos").value,
    };
    words.push(word);
    render();
    form.reset();
    show("list");
});

show("list");
render();