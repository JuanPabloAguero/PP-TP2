const prompt = require("prompt-sync")({ sigint: true });
import type { Tarea } from "../tipos/tarea";
const tareas = require("../datos/tareas");

function agregarTarea(): void {
    // Titulo
    let titulo: string = prompt("Título: ");
    if (titulo.length > 100 || titulo.trim() === "") {
        console.log("Título inválido. Debe tener un máximo de 100 caracteres y no puede estar vacío.");
        agregarTarea();
        return;
    }

    // Descripcion
    let descripcion: string = prompt("Descripción (opcional): ");
    if (descripcion.length > 500) {
        console.log("Descripción inválida. Debe tener un máximo de 500 caracteres.");
        agregarTarea();
        return;
    }

    // Estado
    let estadoInput: string = prompt("Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) / (default Pendiente): ");
    const estadosValidos: { [key: string]: string } = { "P": "Pendiente", "E": "En curso", "T": "Terminada", "C": "Cancelada" };
    let estado: string;

    if (estadoInput === "") {
        estado = "Pendiente";
    } else {
        let estadoKey: string = estadoInput.toUpperCase();
        estado = estadosValidos[estadoKey] || "Pendiente"; // si es false (si no es un string estado valido o es undefined) asignar pendiente por defecto
        if (!estadosValidos[estadoKey]) {
            console.log("Estado inválido. Se establecerá como Pendiente.");
        }
    }

    // Dificultad
    let dificultadInput: string = prompt("Dificultad (1: Fácil / 2: Medio / 3: Difícil) / (default Fácil): ");
    const dificultadesValidas: { [key: string]: string } = { "1": "Fácil", "2": "Medio", "3": "Difícil" };
    let dificultad: string;

    if (dificultadInput === "") {
        dificultad = "Fácil";
    } else {
        dificultad = dificultadesValidas[dificultadInput] || "Fácil"; // si es false asignar facil por defecto
        if (!dificultadesValidas[dificultadInput]) {
            console.log("Dificultad inválida. Se establecerá como Fácil.");
        }
    }

    // Fecha vencimiento
    let fechaInput: string = prompt("Fecha de vencimiento (DD/MM/YYYY) (opcional): ");
    let fechaVencimiento: Date | null;

    if (fechaInput.trim() === "") {
        fechaVencimiento = null;
    } else {
        let partesFecha: string[] = fechaInput.split("/");
        if (partesFecha.length !== 3) {
            console.log("Fecha inválida. Se establecerá como nula.");
            fechaVencimiento = null;
        } else {
            let dia: number = Number(partesFecha[0]);
            let mes: number = Number(partesFecha[1]);
            let anio: number = Number(partesFecha[2]);
            
            // Validar que los valores sean números válidos y positivos
            if (isNaN(dia) || isNaN(mes) || isNaN(anio) || dia <= 0 || mes <= 0 || anio <= 0) {
                console.log("Fecha inválida. Se establecerá como nula.");
                fechaVencimiento = null;
            } else {
                let fechaTemp: Date = new Date(anio, mes - 1, dia);
                if (isNaN(fechaTemp.getTime())) { // .getTime verifica que sea una fecha valida. Returns the stored time value in milliseconds since midnight, January 1, 1970 UTC
                    console.log("Fecha inválida. Se establecerá como nula.");
                    fechaVencimiento = null;
                } else {
                    fechaVencimiento = fechaTemp;
                }
            }
        }
    }

    const nuevaTarea: Tarea = {
        titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        fechaCreacion: new Date(),
        fechaUltimaEdicion: new Date(),
        fechaVencimiento: fechaVencimiento,
        dificultad: dificultad
    };

    tareas.push(nuevaTarea);
    console.log("Tarea agregada: ", nuevaTarea, "\n");
}

export = agregarTarea;