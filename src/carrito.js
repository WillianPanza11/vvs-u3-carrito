// Redondea un importe a dos decimales (D-05).
// Number.EPSILON corrige valores como 1.005, que se guardan como 1.00499999...
function redondear(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
}

const DESCUENTO_MINIMO = 0;
const DESCUENTO_MAXIMO = 100;

function importeLinea(producto) {
    return producto.precio * producto.cantidad;
}

export class Carrito {
    #productos = [];
    #descuento = 0;

    agregarProducto(producto) {
        const existente = this.#buscarProducto(producto.id);
        if (existente) {
            existente.cantidad += producto.cantidad; // D-01: suma la cantidad
            return;
        }
        this.#productos.push({ ...producto });
    }

    obtenerProductos() {
        return this.#productos;
    }

    subtotal() {
        const suma = this.#productos.reduce((s, p) => s + importeLinea(p), 0);
        return redondear(suma);
    }

    aplicarDescuento(porcentaje) {

        if (porcentaje < DESCUENTO_MINIMO || porcentaje > DESCUENTO_MAXIMO) {
            throw new RangeError("El descuento debe estar entre 0 y 100");
        }
        this.#descuento = porcentaje;
    }

    total() {
        const subtotal = this.subtotal();
        const importeDescuento = (subtotal * this.#descuento) / 100;
        return redondear(subtotal - importeDescuento);
    }

    #buscarProducto(id) {
        return this.#productos.find((p) => p.id === id);
    }
}