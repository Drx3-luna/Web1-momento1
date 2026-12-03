const USUARIO_PARQUEADERO = "deiby_parqueadero";
const CLAVE_PARQUEADERO = "HUSS-HUSS";
const MAX_INTENTOS = 3;
const TOTAL_CUPOS = 15;
const VALOR_HORA_PARQUEADERO = 3500;

let ocupado = 0;
let recaudado = 0;

const cobro_hora = (horas, valorHora) => horas * valorHora;
const cupos_libres = (total, ocupado) => total - ocupado;

function validarInicioSesion() {
    let intentos = 0;
    while (intentos < MAX_INTENTOS) {
        const usuario = prompt("Ingrese el usuario:");
        const clave = prompt("Ingrese la clave:");

        intentos++;
        if (usuario === USUARIO_PARQUEADERO && clave === CLAVE_PARQUEADERO) {
            console.log("Acceso concedido\n Bienvenido");
            return true;
        } else if (intentos === MAX_INTENTOS) {
            console.log("Acceso denegado");
        } else if (!usuario || !clave) {
            console.log("Debe ingresar los datos correctos: intentos restantes " + (MAX_INTENTOS - intentos));
        } else {
            console.log("error intente otra vez: intentos restantes " + (MAX_INTENTOS - intentos));
        }
    }
    return false;
}

// Validaciones en funciones
function validarPlaca(placa) {
    if (!placa || placa.trim() === "") {
        console.log("Debe ingresar la placa del vehiculo");
        return false;
    }
    return true;
}

function validarHoras(horas) {
    const numero = Number(horas);
    if (isNaN(numero) || numero <= 0) {
        console.log("Horas inválidas. Ingrese un número mayor a 0.");
        return false;
    }
    return true;
}

function registrarEntrada() {
    if (cupos_libres(TOTAL_CUPOS, ocupado) === 0) {
        console.log("parqueadero lleno, no hay cupos disponible");
        return;
    }

    const placa = prompt("Ingrese placa del vehiculo");
    if (!validarPlaca(placa)) {
        return;
    }

    ocupado++;
    console.log("entrada registrada: " + placa.toUpperCase() + " casillas libres: " + cupos_libres(TOTAL_CUPOS, ocupado));
}

function registrarSalidaVehiculo() {
    if (ocupado === 0) {
        console.log("No hay vehículos en el parqueadero.");
        return;
    }

    const horas = prompt("Horas de permanencia del vehículo:");
    if (!validarHoras(horas)) {
        return;
    }

    const cobro = cobro_hora(Number(horas), VALOR_HORA_PARQUEADERO);
    recaudado += cobro;
    ocupado--;
    console.log("Salida registrada. Total a cobrar: $" + cobro);
}

function menuParqueadero() {
    let opcion;

    do {
        opcion = prompt(
            "PARQUEADERO DEIBY\n1. Registrar entrada\n2. Registrar salida y cobrar\n3. Ver casillas disponibles\n4. Ver total recaudado\n0. Salir"
        );

        switch (opcion) {
            case "1":
                registrarEntrada();
                break;
            case "2":
                registrarSalidaVehiculo();
                break;
            case "3":
                console.log("Casillas disponibles: " + cupos_libres(TOTAL_CUPOS, ocupado) + " de " + TOTAL_CUPOS);
                break;
            case "4":
                console.log("Total recaudado: $" + recaudado);
                break;
            case "0":
                console.log("Turno cerrado. Hasta luego.");
                break;
            default:
                console.log("Opción no válida. Elija una opción del menú.");
        }
    } while (opcion !== "0");
}

function iniciarParqueadero() {
    if (validarInicioSesion()) {
        menuParqueadero();
    }
}

iniciarParqueadero();