import type { Tarea } from "../tipos/tarea";

// Array global para almacenar las tareas de tipo Tarea
const tareas: Tarea[] = []; // const es más seguro que let porque previene re-asignaciones accidentales. No limita las operaciones normales del array

export = tareas;