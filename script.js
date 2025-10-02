let carrito = [];
let contador = document.getElementById("contador");

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  contador.textContent = carrito.length;
  alert(nombre + " agregado al carrito");
}

document.getElementById("carrito-btn").addEventListener("click", function() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
  } else {
    let resumen = "Productos en tu carrito:\n";
    let total = 0;
    carrito.forEach(item => {
      resumen += "- " + item.nombre + " $" + item.precio.toLocaleString() + "\n";
      total += item.precio;
    });
    resumen += "\nTOTAL: $" + total.toLocaleString();
    alert(resumen);
  }
});
