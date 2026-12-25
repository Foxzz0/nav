/* ==================================
   NAVIDAD INTERACTIVA
================================== */

// ELEMENTOS

const regalo = document.getElementById("regalo");

const sobre = document.getElementById("sobre");

const exterior = document.getElementById("exterior");

const interior = document.getElementById("interior");

const volver = document.getElementById("volver");


// PREFERENCIA DE MOVIMIENTO

const reducirMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);


// ESTADOS

let regaloAbierto = false;

let sobreAbierto = false;

let temporizador = null;


// ==================================
// ABRIR REGALO
// ==================================

regalo.addEventListener("click", () => {

  if (regaloAbierto) {
    return;
  }

  regaloAbierto = true;

  // DETENER MOVIMIENTO Y ABRIR

  regalo.classList.add("abierto");

  const duracion = reducirMovimiento.matches
    ? 0
    : 800;

  temporizador = setTimeout(() => {

    // OCULTAR REGALO

    regalo.hidden = true;

    // MOSTRAR SOBRE

    sobre.hidden = false;

    sobre.classList.add("aparecer");

    sobre.focus();

  }, duracion);

});


// ==================================
// ABRIR SOBRE
// ==================================

sobre.addEventListener("click", () => {

  if (sobreAbierto) {
    return;
  }

  sobreAbierto = true;

  // ABRIR SOLAPA

  sobre.classList.remove("aparecer");

  sobre.classList.add("abriendo");

  const duracion = reducirMovimiento.matches
    ? 0
    : 700;

  temporizador = setTimeout(() => {

    // OCULTAR EXTERIOR

    exterior.hidden = true;

    // MOSTRAR INTERIOR

    interior.hidden = false;

    volver.focus();

  }, duracion);

});


// ==================================
// VOLVER AL EXTERIOR
// ==================================

volver.addEventListener("click", () => {

  // CANCELAR TRANSICIONES PENDIENTES

  clearTimeout(temporizador);

  // MOSTRAR EXTERIOR

  exterior.hidden = false;

  // OCULTAR INTERIOR

  interior.hidden = true;

  // REINICIAR ESTADOS

  regaloAbierto = false;

  sobreAbierto = false;

  // REINICIAR REGALO

  regalo.hidden = false;

  regalo.classList.remove("abierto");

  // REINICIAR SOBRE

  sobre.hidden = true;

  sobre.classList.remove(
    "aparecer",
    "abriendo"
  );

  // REGRESAR EL FOCO AL REGALO

  regalo.focus();

});
document.querySelector(".mensaje-exterior").hidden = true;

document.querySelector(".mensaje-exterior").hidden = false;
