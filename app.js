// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (Gimnasio)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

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

/* Calculamos el importe */
const importe = factura.unidades * factura.precioUnitario;

/* Mostramos el recibo */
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
    Importe: `${importe} ${configuracion.moneda}`
});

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

/* Mostramos el duplicado */
pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    "Número de socio": duplicado.socio.numeroSocio,
    Tarifa: duplicado.socio.tarifa,
    Concepto: duplicado.concepto,
    Meses: duplicado.unidades,
    Importe: `${duplicado.unidades * duplicado.precioUnitario} ${configuracion.moneda}`
});