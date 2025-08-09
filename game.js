// game.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Número aleatorio entre 1 y 100
const numeroSecreto = Math.floor(Math.random() * 10) + 1;

console.log("¡¡Adivina el número secreto entre 1 y 10!!");

function preguntar() {
  rl.question("Ingresa tu número: ", (respuesta) => {
    const numeroJugador = parseInt(respuesta);

    if (isNaN(numeroJugador)) {
      console.log("** Por favor, ingresa un número válido.");
      preguntar();
      return;
    }

    if (numeroJugador === numeroSecreto) {
      console.log(":D ¡Ganasteeee! Le atinaste!!!.");
      rl.close();
    } else {
      const diferencia = Math.abs(numeroJugador - numeroSecreto);
      if (diferencia <= 10) {
        console.log(":o Calientito pa");
      } else {
        console.log(":/ Como un  hielo");
      }
      preguntar();
    }
  });
}

preguntar();