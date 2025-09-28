const prompt = require("prompt-sync")({ sigint: true });
import type { Tarea } from "../tipos/tarea";
const tareas = require("../datos/tareas") as import("../tipos/tarea").Tarea[];
const listadoTituloTodasTareas = require("../utiles/listadoTituloTodasTareas");
const listadoTituloTareasPorEstado = require("../utiles/listadoTituloTareasPorEstado");
const editarTarea = require("./editarTarea");

function verTareas(): void {
    if (tareas.length === 0) {
        console.log("No hay tareas registradas.\n");
        return; // regresar al bucle principal
    }

    console.log("Qué tareas deseas ver?");
    console.log("[1] Todas");
    console.log("[2] Pendientes");
    console.log("[3] En curso");
    console.log("[4] Terminadas");
    console.log("[0] Volver");

    let opcion: string = prompt("Opción: ");
    let tareasFiltradas: Tarea[] = [];

    switch(opcion) {
        case "1":
            tareasFiltradas = listadoTituloTodasTareas();
            break;
        case "2":
            tareasFiltradas = listadoTituloTareasPorEstado("Pendiente");
            break;
        case "3":
            tareasFiltradas = listadoTituloTareasPorEstado("En curso");
            break;
        case "4":
            tareasFiltradas = listadoTituloTareasPorEstado("Terminada");
            break;
        case "0":
            return;
            break;
        default:
            console.log("Opción inválida.");
            return;
            break;
    }
    
    // Si las tareas filtradas no son 0, ofrecerle al usuario detalles de una tarea específica o volver
    if (tareasFiltradas.length <= 0) {
        return;
    }

    let num: string = prompt("Ingrese el número de la tarea para ver detalles o presione 0 para volver: ");
    let indice: number = parseInt(num) - 1;
    
    if (num === "0") {
        return;
    }
    
    if (isNaN(indice) || indice < 0 || indice >= tareasFiltradas.length) {
        console.log("Número inválido.\n");
        return;
    }
    
    // Verificación adicional para asegurar que el elemento existe (evita errores de tipado)
    let tareaSeleccionada: Tarea | undefined = tareasFiltradas[indice]; // tareasFiltradas es un array que contiene referencias a los mismos objetos que están en el array original (tareas). No crea copias independientes. Por lo tanto, cualquier cambio que hagas a una tarea filtrada afecta directamente al objeto en el array principal.
    
    if (!tareaSeleccionada) {
        console.log("Tarea no encontrada.\n");
        return;
    }

    console.log("Detalles de la tarea seleccionada: ", tareaSeleccionada, "\n");

    // Si el usuario ingresa una tarea válida, darle la opción de editarla
    let opEditarInput: string = prompt("Si deseas editarla, presione E, o presiona 0 para volver: ");
    let opEditar: string = opEditarInput.toUpperCase();
    
    if (opEditar === "0") {
        return;
    }

    if (opEditar === "E") {
        editarTarea(tareaSeleccionada);
    } else {
        console.log("Opción inválida.\n");
        return;
    }
}

export = verTareas;