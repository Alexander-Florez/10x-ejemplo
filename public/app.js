const mensaje = document.getElementById("mensaje");
const btn = document.getElementById("btn");

mensaje.textContent = "Hola desde node Alex";

btn.addEventListener("click", () => {
  mensaje.textContent = "¡Hiciste clic! " + new Date().toLocaleTimeString();
});
