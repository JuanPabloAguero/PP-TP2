import type { Tarea } from "../tipos/tarea";
const tareas = require("../datos/tareas") as import("../tipos/tarea").Tarea[];

function buscarTareasPorTitulo(tituloBusqueda: string): Tarea[] {
    let resultados: Tarea[] = [];
    let tituloLower: string = tituloBusqueda.toLowerCase();
    
    for (let i = 0; i < tareas.length; i++) {
        let tarea = tareas[i];
        if (tarea && tarea.titulo.toLowerCase() === tituloLower) {
            resultados.push(tarea);
        }
    }
    return resultados;
}

export = buscarTareasPorTitulo;