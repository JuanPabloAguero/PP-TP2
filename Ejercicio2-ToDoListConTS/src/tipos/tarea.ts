export interface Tarea {
    titulo: string;
    descripcion: string;
    estado: string;
    fechaCreacion: Date;
    fechaUltimaEdicion: Date;
    fechaVencimiento: Date | null;
    dificultad: string;
}