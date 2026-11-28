import { describe, test, expect, beforeEach } from "vitest";
import { Carrito } from "../src/carrito.js";

let carrito;

beforeEach(() => {
    carrito = new Carrito();
});

describe("RF-01: agregar productos", () => {
    test("CP-01: agrega un producto con id, nombre, precio y cantidad", () => {
        carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 });

        expect(carrito.obtenerProductos()).toEqual([
            { id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 },
        ]);
    });

    test("CP-04: agregar un ID repetido suma la cantidad (D-01)", () => {
        carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 });
        carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 3 });

        expect(carrito.obtenerProductos()).toEqual([
            { id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 5 },
        ]);
    });
});

describe("RF-02: subtotal", () => {
    test("CP-02: un carrito vacío tiene subtotal 0", () => {
        expect(carrito.subtotal()).toBe(0);
    });

    test("CP-03: suma precio x cantidad de todos los productos", () => {
        carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 });
        carrito.agregarProducto({ id: "P2", nombre: "Cable", precio: 4.25, cantidad: 3 });

        expect(carrito.subtotal()).toBe(43.75);
    });

    test("CP-05: devuelve el subtotal con dos decimales (D-05)", () => {
        carrito.agregarProducto({ id: "P1", nombre: "Lápiz", precio: 0.1, cantidad: 3 });

        expect(carrito.subtotal()).toBe(0.3);
    });
});


describe("RF-03: descuento y total", () => {
    beforeEach(() => {
        carrito.agregarProducto({ id: "P1", nombre: "Teclado", precio: 50, cantidad: 2 });
    });

    test("CP-06: aplica un descuento del 10 % al total", () => {
        carrito.aplicarDescuento(10);

        expect(carrito.total()).toBe(90);
    });

    test("CP-07: sin descuento, el total es igual al subtotal", () => {
        carrito.agregarProducto({ id: "P2", nombre: "Cable", precio: 4.25, cantidad: 3 });

        expect(carrito.total()).toBe(112.75);
    });

    test("CP-08: límite inferior, descuento 0 %", () => {
        carrito.aplicarDescuento(0);

        expect(carrito.total()).toBe(100);
    });

    test("CP-09: límite superior, descuento 100 % deja el total en 0", () => {
        carrito.aplicarDescuento(100);

        expect(carrito.total()).toBe(0);
    });

    test("CP-10: rechaza un descuento menor que 0", () => {
        expect(() => carrito.aplicarDescuento(-1)).toThrow(RangeError);
        expect(() => carrito.aplicarDescuento(-1)).toThrow(/descuento/);
    });

    test("CP-11: rechaza un descuento mayor que 100", () => {
        expect(() => carrito.aplicarDescuento(100.01)).toThrow(RangeError);
        expect(() => carrito.aplicarDescuento(100.01)).toThrow(/descuento/);
    });
});

describe("RF-04: actualizar cantidades y eliminar productos", () => {
    beforeEach(() => {
        carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 });
    });

    test("CP-12: actualiza la cantidad y recalcula el subtotal", () => {
        carrito.actualizarCantidad("P1", 5);

        expect(carrito.obtenerProductos()[0].cantidad).toBe(5);
        expect(carrito.subtotal()).toBe(77.5);
    });

    test("CP-13: elimina un producto y conserva los demás", () => {
        carrito.agregarProducto({ id: "P2", nombre: "Cable", precio: 4.25, cantidad: 3 });

        carrito.eliminarProducto("P1");

        expect(carrito.obtenerProductos().map((p) => p.id)).toEqual(["P2"]);
    });

    test("CP-14: eliminar el único producto deja el carrito vacío", () => {
        carrito.eliminarProducto("P1");

        expect(carrito.obtenerProductos()).toEqual([]);
        expect(carrito.subtotal()).toBe(0);
    });

    test("CP-15: rechaza actualizar la cantidad a 0 (D-04)", () => {
        expect(() => carrito.actualizarCantidad("P1", 0)).toThrow(RangeError);
        expect(() => carrito.actualizarCantidad("P1", 0)).toThrow(/cantidad/);
    });

    test("CP-16: rechaza actualizar o eliminar un ID inexistente", () => {
        expect(() => carrito.actualizarCantidad("X9", 1)).toThrow(/no existe/);
        expect(() => carrito.eliminarProducto("X9")).toThrow(/no existe/);
    });
});


describe("RF-05: rechazo de datos inválidos con errores claros", () => {
    const valido = { id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 };

    test("CP-17: rechaza un precio negativo", () => {
        const producto = { ...valido, precio: -0.01 };

        expect(() => carrito.agregarProducto(producto)).toThrow(RangeError);
        expect(() => carrito.agregarProducto(producto)).toThrow(/precio/);
    });

    test("CP-18: acepta un precio igual a 0 (D-03)", () => {
        carrito.agregarProducto({ ...valido, precio: 0 });

        expect(carrito.subtotal()).toBe(0);
    });

    test.each([
        ["CP-19", 0],
        ["CP-20", -1],
        ["CP-21", 1.5],
    ])("%s: rechaza agregar con cantidad %s", (_id, cantidad) => {
        const producto = { ...valido, cantidad };

        expect(() => carrito.agregarProducto(producto)).toThrow(RangeError);
        expect(() => carrito.agregarProducto(producto)).toThrow(/cantidad/);
    });

    test.each([
        ["texto", "15"],
        ["NaN", NaN],
    ])("CP-22: rechaza un precio de tipo %s", (_tipo, precio) => {
        const producto = { ...valido, precio };

        expect(() => carrito.agregarProducto(producto)).toThrow(TypeError);
        expect(() => carrito.agregarProducto(producto)).toThrow(/precio/);
    });

    test("CP-23: rechaza un nombre vacío o un producto sin id", () => {
        expect(() => carrito.agregarProducto({ ...valido, nombre: "" })).toThrow(/nombre/);
        expect(() => carrito.agregarProducto({ ...valido, id: undefined })).toThrow(/id/);
    });

    test("CP-24: rechaza un descuento que no es número", () => {
        expect(() => carrito.aplicarDescuento("10")).toThrow(TypeError);
        expect(() => carrito.aplicarDescuento("10")).toThrow(/descuento/);
    });

    test("CP-26: rechaza agregar una cantidad que no es número", () => {
        const producto = { ...valido, cantidad: "2" };

        expect(() => carrito.agregarProducto(producto)).toThrow(TypeError);
        expect(() => carrito.agregarProducto(producto)).toThrow(/cantidad/);
    });

    test("CP-27: rechaza actualizar con una cantidad no numérica o decimal", () => {
        carrito.agregarProducto(valido);

        expect(() => carrito.actualizarCantidad("P1", "5")).toThrow(TypeError);
        expect(() => carrito.actualizarCantidad("P1", 1.5)).toThrow(RangeError);
    });

    test("CP-25: un producto rechazado no modifica el carrito", () => {
        carrito.agregarProducto(valido);

        expect(() => carrito.agregarProducto({ ...valido, cantidad: -5 })).toThrow(RangeError);
        expect(carrito.obtenerProductos()).toEqual([valido]);
    });
});