export class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        const existente = this.productos.find((p) => p.id === producto.id);
        if (existente) {
            existente.cantidad += producto.cantidad;
            return;
        }
        this.productos.push({ ...producto });
    }

    obtenerProductos() {
        return this.productos;
    }

    subtotal() {
        const suma = this.productos.reduce((s, p) => s + p.precio * p.cantidad, 0);
        return Math.round((suma + Number.EPSILON) * 100) / 100;
    }
}