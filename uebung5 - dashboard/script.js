// TODO: Selektiere #grid sowie die Buttons #addCardBtn, #removeCardBtn, #colorAllBtn, #resetBtn
const grid = document.getElementById('grid');
const addCardBtn = document.getElementById('addCardBtn');
const removeCardBtn = document.getElementById('removeCardBtn');
const colorAllBtn = document.getElementById('colorAllBtn');
const resetBtn = document.getElementById('resetBtn');
let cardNum = 0;

// TODO: Klick auf "Karte hinzufügen":
// - Erzeuge ein <div class="card"> mit Unterelementen (z. B. Titel + Text)
// - Hänge es an #grid an (appendChild)

addCardBtn.addEventListener('click', addCard);

// TODO: Klick auf "Letzte Karte löschen":
// - Entferne das letzte Kindelement von #grid, falls vorhanden

removeCardBtn.addEventListener('click', removeCard);

// TODO: Klick auf "Alle einfärben":
// - Füge allen .card-Elementen die Klasse "colored" hinzu

colorAllBtn.addEventListener('click', colorAll);

// TODO: Klick auf "Zurücksetzen":
// - Entferne die Klasse "colored" wieder von allen .card-Elementen

resetBtn.addEventListener('click', disColorAll);

// BONUS (optional, weiterhin nur bisheriges Wissen):
// - Zähle die erstellten Karten und nummeriere den Titel ("Karte 1", "Karte 2", ...)
// - Deaktiviere den "Letzte Karte löschen"-Button, wenn keine Karten existieren

removeCardBtn.setAttribute('disabled', 'true');





function addCard() {
    removeCardBtn.removeAttribute('disabled');
    cardNum++;
    const div = document.createElement('div');
    const title = document.createElement('h1');
    title.innerText = `Karte ${cardNum}`;
    const text = document.createElement('p');
    text.innerText = 'Hallo Welt!';
    grid.appendChild(div);
    div.appendChild(title);
    div.appendChild(text);
    div.classList.add('card');
}

function removeCard() {
    cardNum--;
    if (cardNum === 0) {
        removeCardBtn.setAttribute('disabled', 'true');
    }
    grid.removeChild(grid.lastChild);
}

function colorAll() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.add('colored');
    });
}

function disColorAll() {
    const coloredCards = document.querySelectorAll('.colored');
    coloredCards.forEach(card => {
        card.classList.remove('colored');
    })
};