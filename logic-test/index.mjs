import "./styles.css";

const input = document.querySelector("[data-reto]");
const res = document.querySelector("[data-res]");

if (input && res) {
  input.addEventListener("input", (e) => {
    res.innerHTML = e.target.value; //modify this to show text encription
  });
}

export const encrypt = (str) => {
  // TODO: Tu implementación aquí
  return "";
};

/**
 *  Métodos sugeridos
 * * 1. ¿Cómo separarías la oración en unidades procesables?
 * (Pista: String.prototype.split)
 * * 2. ¿Cómo obtienes el código ASCII de un caracter en JS/TS?
 * (Pista: String.prototype.charCodeAt)
 * * 3. Las cadenas en JS son inmutables. ¿Cómo planeas hacer el intercambio (swap)?
 * (Pista: Convertir a array o usar template literals con slicing)
 * * Pista 4: Para seprar las palabras
 * // const mensaje = "Hola mundo";
   // const palabras = mensaje.split(' '); 
   // Esto siempre te dará ['Hola', 'mundo'], sin sorpresas.
 */

/**
 * Casos Borde (Edge Cases)
 * Un buen candidato debería notar que la regla del intercambio
 * puede fallar si no se valida la longitud.
 */
const transformWord = (word) => {
  // Pista visual para el candidato:
  // Si la palabra es "A", el resultado es "65".
  // Si la palabra es "No", el resultado es "78o".
  // Si la palabra es "Sol", el resultado es "83lo".
  // Lógica de transformación...
  return word;
};
