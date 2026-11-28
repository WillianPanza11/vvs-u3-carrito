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

// ---------- Validaciones (RF-05) ----------
// TypeError: el dato no tiene el tipo correcto.
// RangeError: el tipo es correcto, pero el valor está fuera de lo permitido.

function validarTexto(valor, campo) {
    if (typeof valor !== "string" || valor.trim() === "") {
        throw new TypeError(`El ${campo} del producto debe ser un texto no vacío`);
    }
}

function validarNumero(valor, campo) {
    if (typeof valor !== "number" || !Number.isFinite(valor)) {
        throw new TypeError(`${campo} debe ser un número finito`);
    }
}

function validarPrecio(precio) {
    validarNumero(precio, "El precio");
    if (precio < 0) {
        throw new RangeError("El precio no puede ser negativo");
    }
}

function validarCantidad(cantidad) {
    validarNumero(cantidad, "La cantidad");
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new RangeError("La cantidad debe ser un entero mayor que 0");
    }
}

function validarDescuento(porcentaje) {
    validarNumero(porcentaje, "El descuento");
    if (porcentaje < DESCUENTO_MINIMO || porcentaje > DESCUENTO_MAXIMO) {
        throw new RangeError("El descuento debe estar entre 0 y 100");
    }
}

function validarProducto({ id, nombre, precio, cantidad }) {
    validarTexto(id, "id");
    validarTexto(nombre, "nombre");
    validarPrecio(precio);
    validarCantidad(cantidad);
}

// ---------- Carrito ----------

export class Carrito {
    #productos = [];
    #descuento = 0;

    agregarProducto(producto) {
        validarProducto(producto);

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
        validarDescuento(porcentaje);
        this.#descuento = porcentaje;
    }

    total() {
        const subtotal = this.subtotal();
        const importeDescuento = (subtotal * this.#descuento) / 100;
        return redondear(subtotal - importeDescuento);
    }

    actualizarCantidad(id, cantidad) {
        const producto = this.#obtenerExistente(id);
        validarCantidad(cantidad);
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