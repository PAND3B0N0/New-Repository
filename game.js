const min = 1;
const max = 1000;
const secretNumber = Math.floor(Math.random() * (max - min + 1) + min);
const veryClose = 1;    
const close = 5;        
const far = 50;        

function checkGuess() {
    const value = parseInt(document.getElementById("intento").value);
    const difference = Math.abs(value - secretNumber);
    const hint = document.getElementById("pista");

    if (isNaN(value)) {
        hint.textContent = "Ingresa un numero";
        return;
    }

    if (value === secretNumber) {
        hint.textContent = "no conseguiste nada y te consumira el vacio emocional";
        return;
    }

    if (difference <= veryClose) {
        hint.textContent = "te estas quemando perro";
    } else if (difference <= close) {
        hint.textContent = "subio esta vaina";
    } else if (difference <= far) {
        hint.textContent = "mas lejos de ella";
    } else {
        hint.textContent = "ya no te quiere";
    }
}
