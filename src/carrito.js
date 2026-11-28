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
        if (typeof producto.id !== "string" || producto.id.trim() === "") {
            throw new TypeError("El id del producto debe ser un texto no vacío");
        }
        if (typeof producto.nombre !== "string" || producto.nombre.trim() === "") {
            throw new TypeError("El nombre del producto debe ser un texto no vacío");
        }
        if (typeof producto.precio !== "number" || !Number.isFinite(producto.precio)) {
            throw new TypeError("El precio debe ser un número finito");
        }
        if (producto.precio < 0) {
            throw new RangeError("El precio no puede ser negativo");
        }
        if (typeof producto.cantidad !== "number" || !Number.isFinite(producto.cantidad)) {
            throw new TypeError("La cantidad debe ser un número finito");
        }
        if (!Number.isInteger(producto.cantidad) || producto.cantidad <= 0) {
            throw new RangeError("La cantidad debe ser un entero mayor que 0");
        }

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
        if (typeof porcentaje !== "number" || !Number.isFinite(porcentaje)) {
            throw new TypeError("El descuento debe ser un número finito");
        }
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

    actualizarCantidad(id, cantidad) {
        const producto = this.#obtenerExistente(id);
        if (typeof cantidad !== "number" || !Number.isFinite(cantidad)) {
            throw new TypeError("La cantidad debe ser un número finito");
        }
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new RangeError("La cantidad debe ser un entero mayor que 0");
        }
        producto.cantidad = cantidad;
    }

    eliminarProducto(id) {
        this.#obtenerExistente(id);
        this.#productos = this.#productos.filter((p) => p.id !== id);
    }

    #buscarProducto(id) {
        return this.#productos.find((p) => p.id === id);
    }

    // Devuelve el producto o lanza un error claro si no existe (RF-04, RF-05).
    #obtenerExistente(id) {
        const producto = this.#buscarProducto(id);
        if (!producto) {
            throw new Error(`El producto "${id}" no existe en el carrito`);
        }
        return producto;
    }
}