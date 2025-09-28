import type { Tarea } from "../tipos/tarea";
const tareas = require("../datos/tareas") as import("../tipos/tarea").Tarea[];

function listadoTituloTareasPorEstado(estado: string) { // Muestra el indice en el arreglo y el título de las tareas según su estado, retorna un array filtrado por estado
    if (tareas.length === 0) {
        console.log("No hay tareas registradas.\n");
        return [];
    }

    console.log(`Listado de tareas con estado "${estado}": `);
    const tareasFiltradas: Tarea[] = [];

    // Construir el array manualmente sin filter
    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        if (tarea && tarea.estado === estado) {
            tareasFiltradas.push(tarea);
        }
    }
    
    // Mostrar las tareas filtradas
    for (let i = 0; i < tareasFiltradas.length; i++) {
        const tarea = tareasFiltradas[i];
        if (tarea) {
            console.log(`[${i + 1}] ${tarea.titulo}`);
        }
    }
    
    return tareasFiltradas;
}

export = listadoTituloTareasPorEstado;
