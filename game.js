// game.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Número aleatorio entre 1 y 50
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentosRestantes = 5;

console.log("Adivina el número secreto entre 1 y 100");
console.log("Tienes 5 intentos para adivinarlo.\n");

function preguntar() {
  if (intentosRestantes === 0) {
    console.log(`¡Se acabaron tus intentos! El número era ${numeroSecreto}.`);
    rl.close();
    return;
  }

  rl.question(`Intentos restantes: ${intentosRestantes} → Ingresa tu número: `, (respuesta) => {
    const numeroJugador = parseInt(respuesta);

    if (isNaN(numeroJugador) || numeroJugador < 1 || numeroJugador > 50) {
      console.log("Ingresa un número válido entre 1 y 50.");
      preguntar();
      return;
    }

    if (numeroJugador === numeroSecreto) {
      console.log("¡Correcto! Adivinaste el número.");
      rl.close();
    } else {
      const diferencia = Math.abs(numeroJugador - numeroSecreto);
      if (diferencia <= 4) {
        console.log("Calienteeeeee amigo");
      } else {
        console.log("Frío amigo");
      }
      intentosRestantes--;
      preguntar();
    }
  });
}

preguntar();