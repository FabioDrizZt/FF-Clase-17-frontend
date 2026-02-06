const saludar = () => alert("¡Hola mundo!")


const miBoton = document.querySelector("#my-event-button")
const clickCount = document.querySelector("#click-count")

miBoton.addEventListener("click", () => {
  clickCount.innerHTML = ++clickCount.innerHTML
})

/* Eventos del ratón */
const areaInteractiva = document.querySelector("#interactive-area")
const mousePosition = document.querySelector("#mouse-position")
const clickStatus = document.querySelector("#click-status")
const doubleClickStatus = document.querySelector("#double-click-status")

// mousemove: se activa cuando el ratón se mueve sobre el área interactiva
areaInteractiva.addEventListener("mousemove", (event) => {
  const position = `Posición: X: ${event.clientX}, Y: ${event.clientY}`

  mousePosition.innerHTML = position
})
// mouseout: se activa cuando el ratón  deja  el área interactiva
areaInteractiva.addEventListener("mouseout", () => {
  mousePosition.innerHTML = "Posición: --"
})
// mousedown: se activa cuando el ratón se presiona sobre el área interactiva
areaInteractiva.addEventListener("mousedown", () => {
  clickStatus.innerHTML = "Click presionado"
})
// mouseup: se activa cuando el ratón se libera sobre el área interactiva
areaInteractiva.addEventListener("mouseup", () => {
  clickStatus.innerHTML = "Click soltado"
})
// dblclick: se activa cuando el ratón se presiona dos veces sobre el área interactiva
areaInteractiva.addEventListener("dblclick", () => {
  doubleClickStatus.innerHTML = "Doble click presionado"
  setTimeout(() => {
    doubleClickStatus.innerHTML = ""
  }, 2000);
})
// contextmenu: se activa cuando el ratón se presiona el botón derecho sobre el área interactiva
areaInteractiva.addEventListener("contextmenu", () => {
  clickStatus.innerHTML = "Clic derecho presionado"
    setTimeout(() => {
    clickStatus.innerHTML = ""
  }, 2000);
})