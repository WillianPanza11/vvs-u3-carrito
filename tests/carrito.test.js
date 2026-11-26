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