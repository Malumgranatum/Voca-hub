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
const wordList = document.querySelector('#word-list');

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
        korean: document.querySelector("#korean").value.trim(),
        japanese: document.querySelector("#japanese").value.trim(),
        pos: document.querySelector("#pos").value,
    };
    words.push(word);
    render();
    form.reset();
    show("list");
});

show("list");
render();