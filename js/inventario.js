export class Inventario {
  constructor() {
    this.primero = null;
    this.final = null;
  }

  agregar(producto){
    producto.siguiente = null
    producto.anterior = null
    if(!this.primero){
      this.primero = producto;
      this.final = producto;
    }else{
      this.final.siguiente = producto;
      producto.anterior = this.final;
      this.final = producto
    }
    return true;
  }

  buscarCodigo(codigo){
    let actual = this.primero;
    while (actual) {
      if (actual.codigo === codigo) {
        return actual;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  eliminarCodigo(codigo){
    let actual = this.primero;
    while (actual) {
      if (actual.codigo === codigo) {
        if (actual.anterior) {
          actual.anterior.siguiente = actual.siguiente;
        } else {
          this.primero = actual.siguiente;
        }
        if (actual.siguiente) {
          actual.siguiente.anterior = actual.anterior;
        } else {
          this.final = actual.anterior;
        }
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  listadoTexto(){
    let actual = this.primero;
    let listado = "";
    while (actual) {
      listado += `Código: ${actual.codigo}, Nombre: ${actual.nombre}, Precio: ${actual.precio}, Cantidad: ${actual.cantidad}\n`;
      actual = actual.siguiente;
    }
    return listado;
  }

  extraerPrimero(){ //Devolverlo y eliminarlo del inventario
    if(!this.primero) return null;
    const producto = this.primero;
    this.primero = this.primero.siguiente;
    if(this.primero) this.primero.siguiente = null;
    else this.final = null;
    producto.siguiente = null;
    producto.anterior = null;
    return producto;
  }

  extraerUltimo(){ //Devolverlo y eliminarlo del inventario
    if(!this.final) return null;
    const producto = this.final;
    this.final = this.final.anterior;
    if(this.final) this.final.anterior = null;
    else this.primero = null;
    producto.siguiente = null;
    producto.anterior = null;
    return producto;
  }

  listadoInverso(){
    let actual = this.final;
    let listado = "";
    while (actual) {
      listado += `Código: ${actual.codigo}, Nombre: ${actual.nombre}, Precio: ${actual.precio}, Cantidad: ${actual.cantidad}\n`;
      actual = actual.anterior;
    }
    return listado;
  }

}