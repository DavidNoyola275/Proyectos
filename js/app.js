// ...existing code...
import { Inventario } from "./inventario.js";
import { Producto } from "./producto.js";

const inventario = new Inventario();

const txtCod = document.getElementById("txtCod");
const txtNom = document.getElementById("txtNom");
const txtCant = document.getElementById("txtCant");
const txtPre = document.getElementById("txtPre");

const mensaje = document.getElementById("mensaje");
const detalles = document.getElementById("detalles");
const lista = document.getElementById("lista");

function limpiarCampos(){
  txtCod.value = "";
  txtNom.value = "";
  txtCant.value = "";
  txtPre.value = "";
}

function mostrarMensaje(textoHTML) {
  mensaje.innerHTML = textoHTML;
}

function mostrarDetalles(producto) {
  if (typeof producto === "string") {
    detalles.textContent = producto;
    return;
  }
  if (producto)
    detalles.innerHTML = producto.info ? producto.info() : producto.info();
  else detalles.textContent = "No hay información disponible.";
}

function mostrarLista(texto) {
  if (!texto) {
    lista.innerHTML = "";
    lista.style.display = "none";
    return;
  }
  lista.innerHTML = `<pre>${texto}</pre>`;
  lista.style.display = "block";
}

function ocultarLista() {
  lista.innerHTML = "";
  lista.style.display = "none";
}
ocultarLista();

const btnAdd = document.getElementById("btnAdd");
btnAdd.addEventListener("click", () => {
  const codigo = txtCod.value.trim();
  const nombre = txtNom.value.trim();
  const cantidad = Number(txtCant.value);
  const precio = Number(txtPre.value);

  if (!codigo || !nombre || Number.isNaN(precio) || Number.isNaN(cantidad)) {
    alert(
      "Completa todos los campos correctamente (precio y cantidad deben ser números)."
    );
    return;
  }
  if (inventario.buscarCodigo(codigo)) {
    alert("Ya existe un producto con ese código.");
    return;
  }
  const producto = new Producto(codigo, nombre, precio, cantidad);
  inventario.agregar(producto);
  ocultarLista();

  mostrarMensaje(producto.info());
  mostrarDetalles("Producto agregado");
  limpiarCampos();
});

const btnFind = document.getElementById("btnFind");
btnFind.addEventListener("click", () => {
  const codigo = txtCod.value.trim();

  if (!codigo) {
    alert("Ingresa un código para buscar.");
    return;
  }
  ocultarLista();

  const producto = inventario.buscarCodigo(codigo);
  if(!producto){
    mostrarMensaje(`Producto con código ${codigo} no encontrado.`);
    mostrarDetalles("Producto no encontrado");
    limpiarCampos();
    return;
  }
  mostrarMensaje(producto.info());
  mostrarDetalles("Producto encontrado");
  limpiarCampos();
});

const btnDelete = document.getElementById("btnDelete");
btnDelete.addEventListener("click", () => {
  const codigo = txtCod.value.trim();
  if (!codigo) {
    alert("Ingresa un código para eliminar.");
    return;
  }
  ocultarLista();

  if (inventario.eliminarCodigo(codigo)) {
    mostrarMensaje(`Producto con código ${codigo} eliminado.`);
    mostrarDetalles("Producto eliminado");
    limpiarCampos();
  } else {
    mostrarMensaje(`Producto con código ${codigo} no encontrado.`);
    mostrarDetalles("Producto no encontrado");
  }
  limpiarCampos();
});

const btnListText = document.getElementById("btnListText");
btnListText.addEventListener("click", () => {
  const listado = inventario.listadoTexto();
  mostrarMensaje("");
  mostrarDetalles("Listado de productos");
  mostrarLista(listado || "No hay productos.");
  limpiarCampos();
});

const btnListInverso = document.getElementById("btnListInverso");
btnListInverso.addEventListener("click", () => {
  const listado = inventario.listadoInverso();
  mostrarMensaje(""); // limpiar mensaje
  mostrarDetalles("Listado de productos");
  mostrarLista(listado || "No hay productos.");
  limpiarCampos();
});

const btnExtraerPrimero = document.getElementById("btnExtraerPrimero");
btnExtraerPrimero.addEventListener("click", () => {
  ocultarLista();
  const producto = inventario.extraerPrimero();
  if (producto) {
    mostrarMensaje(producto.info());
    mostrarDetalles("Producto extraido");
  } else {
    mostrarMensaje("No hay productos para extraer.");
    mostrarDetalles("No hay producto extraído");
  }
  limpiarCampos();
});

const btnExtraerUltimo = document.getElementById("btnExtraerUltimo");
btnExtraerUltimo.addEventListener("click", () => {
  ocultarLista();
  const producto = inventario.extraerUltimo();
  if (producto) {
    mostrarMensaje(producto.info());
    mostrarDetalles("Producto extraido");
  } else {
    mostrarMensaje("No hay productos para extraer.");
    mostrarDetalles("No hay producto extraído");
  }
  limpiarCampos();
});