# vvs-u3-carrito
# Carrito de compras con TDD

![CI](https://github.com/WillianPanza11/vvs-u3-carrito.git)

Módulo JavaScript de un carrito de compras desarrollado con desarrollo dirigido por pruebas (TDD), Vitest y GitHub Actions.

Actividad de la Unidad 3 de Verificación y Validación de Software, Universidad Politécnica Salesiana.
Autor: Willian Panza.

## Requisitos funcionales

| ID | Requisito |
|---|---|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva |
| RF-02 | Calcular subtotal y total |
| RF-03 | Aplicar un descuento de 0 a 100 %, sin totales negativos |
| RF-04 | Actualizar cantidades y eliminar productos |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango con errores claros |

## Instalación desde cero

### 1. Requisitos previos

| Herramienta | Versión | Comprobar con |
|---|---|---|
| Node.js | 20.19 o superior | `node -v` |
| npm | Incluido con Node.js | `npm -v` |
| Git | Cualquier versión reciente | `git --version` |

### 2. Clonar el repositorio

```bash
git clone https://github.com/WillianPanza11/vvs-u3-carrito.git
cd vvs-u3-carrito
```

### 3. Instalar dependencias

```bash
npm ci
```

`npm ci` instala exactamente las versiones registradas en `package-lock.json`, de modo que cualquier persona obtiene el mismo entorno.

### 4. Ejecutar las pruebas

```bash
npm test
```

Resultado esperado: `Tests  28 passed (28)`.

### 5. Medir la cobertura

```bash
npm run coverage
```

Resultado esperado: 100 % de sentencias, ramas, funciones y líneas. El reporte detallado se genera en `coverage/index.html`; ábralo en el navegador.

## Uso del módulo

```javascript
import { Carrito } from "./src/carrito.js";

const carrito = new Carrito();
carrito.agregarProducto({ id: "P1", nombre: "Mouse", precio: 15.5, cantidad: 2 });
carrito.agregarProducto({ id: "P2", nombre: "Cable", precio: 4.25, cantidad: 3 });

carrito.subtotal();              // 43.75
carrito.aplicarDescuento(10);
carrito.total();                 // 39.38
carrito.actualizarCantidad("P1", 1);
carrito.eliminarProducto("P2");
```

Los datos inválidos lanzan `TypeError` (tipo incorrecto), `RangeError` (valor fuera de rango) o `Error` (producto inexistente), con un mensaje que nombra el campo.

## Estructura del repositorio

```
├── .github/workflows/ci.yml   Integración continua (push y pull_request)
├── docs/casos-prueba.md       Casos normales, de borde e inválidos por requisito
├── evidencias/                Salidas de cada etapa RED, GREEN y REFACTOR, y de cobertura
├── src/carrito.js             Módulo del carrito
├── tests/carrito.test.js      28 pruebas con Vitest
├── vitest.config.js           Configuración de pruebas y cobertura
├── package.json
├── package-lock.json
├── .npmrc
└── .gitignore
```

## Ciclos TDD

Cada etapa tiene su propio commit y su evidencia en `evidencias/`. Pueden revisarse con `git log --oneline`.

| Ciclo | Requisito | RED | GREEN | REFACTOR |
|---|---|---|---|---|
| 1 | RF-01, RF-02 | 5 fallidas | 5 aprobadas (tras un primer intento con 2 fallidas) | Extrae redondeo y búsqueda; campo privado |
| 2 | RF-03 | 6 fallidas | 11 aprobadas | Nombra los límites del descuento |
| 3 | RF-04 | 5 fallidas | 16 aprobadas | Extrae la validación de producto existente |
| Fase C | RF-05 | 9 fallidas | 26 aprobadas; 28 tras analizar cobertura | Extrae las validaciones a funciones |

## Integración continua

El workflow `.github/workflows/ci.yml` se ejecuta en cada `push` y en cada `pull_request` hacia `main`. Instala Node.js 20, ejecuta `npm ci`, `npm test` y `npm run coverage`, y guarda el reporte de cobertura como artefacto descargable en la pestaña **Actions**.

Los commits de las etapas RED aparecen en rojo en Actions: es el comportamiento esperado, porque registran pruebas que fallan antes de que exista el código.

## Notas técnicas

- **Vitest 4.1.12.** Vitest 5 requiere Node.js 22.12 o superior; la versión 4 mantiene la compatibilidad con Node.js 20.
- **`.npmrc` con `legacy-peer-deps=true`.** Evita un error del instalador de npm (`Cannot read properties of null (reading 'edgesOut')`) al resolver las dependencias de Vitest 4 en algunas versiones de npm.
- **Sin dependencias ni secretos en el repositorio.** `.gitignore` excluye `node_modules/`, `coverage/` y archivos `.env`. El proyecto no usa claves ni variables secretas.