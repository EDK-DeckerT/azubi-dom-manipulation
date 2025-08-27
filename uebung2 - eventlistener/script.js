// TODO: Selektiere den Button #clickBtn und das Absatz-Element #output
const button = document.getElementById('clickBtn');
const output = document.getElementById('output');
const output2 = document.getElementById('output2');
// TODO: Füge dem Button einen Klick-Eventlistener hinzu
// - Bei Klick soll im Absatz "Button wurde geklickt!" stehen
// - Außerdem soll der Button eine CSS-Klasse "clicked" erhalten


button.addEventListener('click', onClick);

function onClick(){
    output.innerText = 'Button wurde geklickt!';
    button.classList.toggle('clicked');
}
// BONUS:
// - Zähle die Klicks und zeige sie an ("Button wurde X-mal geklickt")
// - Nutze classList.toggle, um die Klasse beim Klick an- und wieder auszuschalten
count = 0;

button.addEventListener('click', countF);

function countF () {
    count++;
    output2.innerText = `Count: ${count}`;
}

