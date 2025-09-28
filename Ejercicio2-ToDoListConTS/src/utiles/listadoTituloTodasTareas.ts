import type { Tarea } from "../tipos/tarea";
const tareas = require("../datos/tareas") as import("../tipos/tarea").Tarea[];

function listadoTituloTodasTareas(): Tarea[] { // Muestra el indice en el arreglo y el título de todas las tareas, retorna el array completo
    if (tareas.length === 0) {
        console.log("No hay tareas registradas.\n");
        return [];
    }

    console.log("Listado de todas las tareas: ");
    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        if (tarea) { // Verificación de que la tarea existe para que no marque error por tipo undefined
            console.log(`[${i + 1}] ${tarea.titulo}`);
        }
    }
    return tareas;
}

export = listadoTituloTodasTareas;