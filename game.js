
const minimo = 1;
const max = 1000;
const secreto = Math.floor(Math.random(minimo,max)* (max - minimo + 1) + minimo);
const muyCerca = 1;    
const cerca = 5;        
const lejos = 50;        

function probar() {
    const valor = parseInt(document.getElementById("intento").value);
    const diferencia = Math.abs(valor - secreto);
    const pista = document.getElementById("pista");

    if (isNaN(valor)) {
        pista.textContent = "Ingresa un numero";
        return;
    }

    if (valor === secreto) {
        pista.textContent = "no conseguiste nada y te consumira el vacio emocional";
        return;
    }

    if (diferencia <= muyCerca) {
        pista.textContent = "te estas quemando perro";
    } else if (diferencia <= cerca) {
        pista.textContent = "subio esta vaina";
    } else if (diferencia <= lejos) {
        pista.textContent = "mas lejos de ella";
    } else {
        pista.textContent = "ya no te quiere";
    }
}
