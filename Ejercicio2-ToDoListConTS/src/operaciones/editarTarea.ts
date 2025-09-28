const prompt = require("prompt-sync")({ sigint: true });
import type { Tarea } from "../tipos/tarea";

function editarTarea(tarea: Tarea): void {
    console.log("Estás editando la tarea: ", tarea.titulo);
    console.log("- Si deseas mantener los valores de un atributo, simplemente dejalo en blanco");
    console.log("- Si deseas dejar en blanco un atributo, escribe un espacio\n");

    // Descripción
    let descripcionInput: string = prompt(`Ingresa la descripción (actual: ${tarea.descripcion || "vacía"}): `);
    if (descripcionInput.trim() !== "") { // editar solo si no deja en blanco el atributo
        if (descripcionInput === " ") { // espacio para dejar en blanco el atributo
            tarea.descripcion = "";
        } else if (descripcionInput.length > 500) {
            console.log("Descripción inválida. Debe tener un máximo de 500 caracteres.");
        } else {
            tarea.descripcion = descripcionInput;
        }
    }

    // Estado
    let estadoInput: string = prompt(`Ingresa el estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada) (actual: ${tarea.estado}): `);
    const estadosValidos: { [key: string]: string } = { "P": "Pendiente", "E": "En curso", "T": "Terminada", "C": "Cancelada" };
    if (estadoInput.trim() !== "") {
        const estadoKey: string = estadoInput.toUpperCase();
        if (estadosValidos[estadoKey]) {
            tarea.estado = estadosValidos[estadoKey];
        } else {
            console.log("Estado inválido.");
        }
    }

    // Dificultad
    let dificultadInput: string = prompt(`Ingresa la dificultad (1: Fácil / 2: Medio / 3: Difícil) (actual: ${tarea.dificultad}): `);
    const dificultadesValidas: { [key: string]: string } = { "1": "Fácil", "2": "Medio", "3": "Difícil" };
    if (dificultadInput.trim() !== "") {
        if (dificultadesValidas[dificultadInput]) {
            tarea.dificultad = dificultadesValidas[dificultadInput];
        } else {
            console.log("Dificultad inválida.");
        }
    }

    // Fecha de vencimiento
    let fechaVencimientoInput: string = prompt(`Ingresa la fecha de vencimiento (DD/MM/YYYY) (actual: ${tarea.fechaVencimiento ? tarea.fechaVencimiento.toLocaleDateString() : "vacía"}): `);
    if (fechaVencimientoInput.trim() !== "") {
        if (fechaVencimientoInput === " ") {
            tarea.fechaVencimiento = null;
        } else {
            let partesFecha: string[] = fechaVencimientoInput.split("/");
            if (partesFecha.length !== 3) {
                console.log("Fecha inválida. Se mantendrá el valor actual.");
            } else {
                let dia: number = Number(partesFecha[0]);
                let mes: number = Number(partesFecha[1]);
                let anio: number = Number(partesFecha[2]);
                
                // Validar que los valores sean números válidos
                if (isNaN(dia) || isNaN(mes) || isNaN(anio) || dia <= 0 || mes <= 0 || anio <= 0) {
                    console.log("Fecha inválida. Se mantendrá el valor actual.");
                } else {
                    let fechaTemp: Date = new Date(anio, mes - 1, dia);
                    if (isNaN(fechaTemp.getTime())) {
                        console.log("Fecha inválida. Se mantendrá el valor actual.");
                    } else {
                        tarea.fechaVencimiento = fechaTemp;
                    }
                }
            }
        }
    }

    // Actualizar fecha de última edición
    tarea.fechaUltimaEdicion = new Date();
    
    console.log("Tarea editada: ", tarea);
}

export = editarTarea;