const prompt = require("prompt-sync")({ sigint: true });
const buscarTareasPorTitulo = require("./buscarTareasPorTitulo");
const editarTarea = require("./editarTarea");
import type { Tarea } from "../tipos/tarea";

function buscarTarea(): void {
    let tituloInput: string = prompt("Introduce el título de una tarea para buscarla: ");
    let resultados: Tarea[] = buscarTareasPorTitulo(tituloInput);

    if (resultados.length === 0) {
        console.log(`No se encontraron tareas con el título: ${tituloInput}.`);
        return;
    }
    
    // Mostrar títulos de las tareas encontradas
    console.log("Tareas encontradas: ");
    for (let i = 0; i < resultados.length; i++) {
        let tarea = resultados[i];
        if (tarea) {
            console.log(`[${i + 1}] ${tarea.titulo}`);
        }
    }
    
    console.log("\n¿Deseas ver los detalles de alguna tarea?");
    let num: string = prompt("Introduce el número de la tarea para ver detalles o 0 para volver: ");
    let indice: number = parseInt(num) - 1;
    
    if (num === "0") {
        return;
    }
    
    if (isNaN(indice) || indice < 0 || indice >= resultados.length) {
        console.log("Número inválido.");
        return;
    }
    
    // Verificación adicional para asegurar que el elemento existe (evita errores de tipado)
    let tareaSeleccionada: Tarea | undefined = resultados[indice];
    
    if (!tareaSeleccionada) {
        console.log("Tarea no encontrada.");
        return;
    }
    
    console.log("Detalles de la tarea seleccionada: ");
    console.log(tareaSeleccionada);

    // Si el usuario ingresa una tarea válida, darle la opción de editarla
    let opEditar: string = prompt("\nSi deseas editarla, presione E, o presiona 0 para volver: ");
    opEditar = opEditar.toUpperCase();

    if (opEditar === "0") {
        return;
    }
    
    if (opEditar === "E") {
        editarTarea(tareaSeleccionada);
    } else {
        console.log("Opción inválida.");
        return;
    }
}

export = buscarTarea;