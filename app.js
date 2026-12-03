// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio
// =============================================================================

/* Importamos las funciones */
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

/* Prueba de carga */
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


/* 1.1 Objetos literales */

/* Configuración del gimnasio */
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€"
});

/* Datos del gimnasio */
const nombre = "Gym Fitness";
const cif = "B00000000";
const ciudad = "Jaén";

const emisor = { nombre, cif, ciudad };

/* Datos del recibo */
const factura = {
    numero: "F-2026-0001",
    fecha: "2026-12-02",
    cliente: {
        nombre: "Rafael Ordóñez",
        nif: "12345678Z",
        email: "rafaordonez@example.com"
    },
    emisor,
    concepto: "Cuota mensual",
    unidades: 1,
    precioUnitario: 30,
    pagada: false,
    socio: {
        numeroSocio: 101,
        tarifa: "completa"
    }
};

/* Consultamos propiedades */
console.log(factura.numero);
console.log(factura["precioUnitario"]);
console.log(factura.cliente.email);

/* Acceso mediante una variable */
const campo = "unidades";
console.log(factura[campo]);
console.log(factura.campo);

/* Modificamos, añadimos y eliminamos propiedades */
factura.unidades = 2;
factura.formaPago = "Tarjeta";
factura.notaInterna = "Revisar cuota";
delete factura.notaInterna;

/* configuracion.iva = 0.10; */


/* 1.2 Referencias y copia */

/* Referencia al mismo objeto */
const alias = factura;
console.log(alias === factura);

/* Copia superficial */
const copiaSuperficial = { ...factura, numero: "F-2027-0001" };
console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.cliente === factura.cliente);

/* La copia superficial comparte los objetos anidados */

/* Copia independiente */
const duplicado = structuredClone(factura);
duplicado.numero = "F-2027-0001";
duplicado.fecha = "2027-01-02";
duplicado.unidades = 1;
duplicado.cliente.email = "rafa@example.com";
duplicado.socio.tarifa = "mañanas";

/* Comprobamos que la original no cambia */
console.log(factura.cliente.email);
console.log(duplicado.cliente.email);
console.log(duplicado.cliente === factura.cliente);


/* 1.3 Métodos y this */

/* Operaciones de los recibos */
const operaciones = {
    calcularBase() {
        return this.unidades * this.precioUnitario;
    },

    calcularDescuento() {
        if (this.socio.tarifa === "mañanas") {
            return this.calcularBase() * 0.10;
        }
        return 0;
    },

    calcularIva() {
        return (this.calcularBase() - this.calcularDescuento()) * configuracion.iva;
    },

    calcularTotal() {
        return this.calcularBase() - this.calcularDescuento() + this.calcularIva();
    }
};

/* Asignamos los métodos al original */
factura.calcularBase = operaciones.calcularBase;
factura.calcularDescuento = operaciones.calcularDescuento;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

/* Asignamos los métodos al duplicado */
duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularDescuento = operaciones.calcularDescuento;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

/* Comprobamos la base */
console.log(factura.calcularBase());
console.log(duplicado.calcularBase());

/* Si guardamos el método en una variable, pierde su this */
// const calcular = factura.calcularTotal;
// calcular();

/* Mostramos los dos recibos */
function pintarFacturas() {
    pintarFicha("#ficha-principal", `Recibo ${factura.numero}`, {
        Fecha: factura.fecha,
        Cliente: factura.cliente.nombre,
        NIF: factura.cliente.nif,
        Gimnasio: factura.emisor.nombre,
        "Número de socio": factura.socio.numeroSocio,
        Tarifa: factura.socio.tarifa,
        Concepto: factura.concepto,
        Meses: factura.unidades,
        "Precio mensual": `${factura.precioUnitario} ${configuracion.moneda}`,
        Base: `${factura.calcularBase()} ${configuracion.moneda}`,
        Descuento: `${factura.calcularDescuento()} ${configuracion.moneda}`,
        IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
        Total: `${factura.calcularTotal()} ${configuracion.moneda}`
    });

    pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
        Fecha: duplicado.fecha,
        Cliente: duplicado.cliente.nombre,
        Email: duplicado.cliente.email,
        "Número de socio": duplicado.socio.numeroSocio,
        Tarifa: duplicado.socio.tarifa,
        Concepto: duplicado.concepto,
        Meses: duplicado.unidades,
        "Precio mensual": `${duplicado.precioUnitario} ${configuracion.moneda}`,
        Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
        Descuento: `${duplicado.calcularDescuento()} ${configuracion.moneda}`,
        IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
        Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`
    });
}

pintarFacturas();

/* Botón para recalcular */
const botonRecalcular = document.querySelector("#recalcular");

/* Incorrecto: this sería el botón y no la factura */
// botonRecalcular.addEventListener("click", factura.calcularTotal);

/* Añadimos un mes y actualizamos */
botonRecalcular.addEventListener("click", () => {
    factura.unidades += 1;
    pintarFacturas();
    mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
});