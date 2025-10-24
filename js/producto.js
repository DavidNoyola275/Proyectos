export class Producto {
  constructor(codigo, nombre, precio, cantidad) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
    this.siguiente = null;
    this.anterior = null;
  }

info() {
    return `Código: ${this.codigo} - Nombre: ${this.nombre} - Precio: $${this.precio} - Cantidad: ${this.cantidad}`;
  }
}