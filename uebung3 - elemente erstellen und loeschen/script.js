// TODO: Selektiere #list, #addBtn und #removeBtn
const list = document.getElementById('list');
const addBtn = document.getElementById('addBtn');
const removeBtn = document.getElementById('removeBtn');
// TODO: Klicke auf "addBtn" → neues <li> mit Text "Neues Item" zur Liste hinzufügen
// Tipp: document.createElement("li"), innerText, appendChild
addBtn.addEventListener('click', addItem);
let itemNum = 0;
function addItem() {
    const listItem = document.createElement('li');
    itemNum++;
    listItem.innerText = `Neues Item ${itemNum}`;
    list.appendChild(listItem);
}
// TODO: Klicke auf "removeBtn" → letztes <li> entfernen (falls vorhanden)
// Tipp: list.lastElementChild prüfen und removeChild nutzen

removeBtn.addEventListener('click', removeItem);

function removeItem() {
    if (list.children.length > 0) {
        list.removeChild(list.lastElementChild);
        itemNum--;
    } else {
        const listItemEmpty = document.createElement('li');
        listItemEmpty.classList.add('empty-hint')
        listItemEmpty.innerText = "Keine Einträge";
        list.appendChild(listItemEmpty);
    }
}


// BONUS (optional):
// - Verwende eine fortlaufende Nummer: "Item 1", "Item 2", ...
// - Wenn die Liste leer ist, zeige stattdessen einen Platzhalter-Text "<li class='empty-hint'>Keine Einträge</li>"
