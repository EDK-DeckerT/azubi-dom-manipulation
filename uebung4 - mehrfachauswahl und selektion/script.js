// TODO: Selektiere alle <p>-Elemente des Containers .paragraphs
// Tipp: document.querySelectorAll(".paragraphs p")
const paragraphs = document.querySelectorAll('.paragraphs p');
const blueBtn = document.getElementById('colorAllBtn');
const ndRedBtn = document.getElementById('altColorBtn');
const resetBtn = document.getElementById('resetBtn');
const ndParagraphs = document.querySelectorAll('.paragraphs p:nth-Child(2n)');


// TODO: "Alle blau färben":
// - Entferne zuvor evtl. vorhandene Farb-Klassen von allen Absätzen
// - Füge allen Absätzen die Klasse "blue" hinzu
blueBtn.addEventListener('click', removeColor);
blueBtn.addEventListener('click', addBlue);


// TODO: "Jeden zweiten rot färben":
// - Entferne zuvor evtl. vorhandene Farb-Klassen von allen Absätzen
// - Füge bei geradem Index (2., 4., ...) die Klasse "red" hinzu
// - Alle anderen bleiben ohne Klasse oder werden ggf. wieder blau gesetzt (eigene Entscheidung)
ndRedBtn.addEventListener('click', removeColor);
ndRedBtn.addEventListener('click', ndRed);


// TODO: "Zurücksetzen":
// - Entferne Farb-Klassen von allen Absätzen
resetBtn.addEventListener('click', removeColor);


// BONUS (optional):
// - Baue eine Funktion clearColors(paragraphs), die "blue" und "red" überall entfernt
// - Lasse beim Klick auf einen Absatz dessen Farbe togglen (classList.toggle("blue"))
paragraphs.forEach(paragraph => {
    paragraph.addEventListener('click', toggleBlue);
})




function removeColor() {
    paragraphs.forEach(paragraph => {
        paragraph.classList.remove('blue');
        paragraph.classList.remove('red');
    })
}

function addBlue() {
    paragraphs.forEach( paragraph => {
        paragraph.classList.add('blue');
    })
}

function ndRed() {
    ndParagraphs.forEach(paragraph => {
        paragraph.classList.add('red');
    })
}

function toggleBlue(ev) {
    ev.target.classList.toggle('blue')
}
