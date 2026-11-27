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