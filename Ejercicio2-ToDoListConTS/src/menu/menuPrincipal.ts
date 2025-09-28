const prompt = require("prompt-sync")({ sigint: true });
const verTareas = require("../operaciones/verTareas");
const buscarTarea = require("../operaciones/buscarTarea");
const agregarTarea = require("../operaciones/agregarTarea");

function menuPrincipal(): void {
    let opcion: string;
    do {
        console.log("\nMenú Principal");
        console.log("[1] Ver mis tareas");
        console.log("[2] Buscar una tarea");
        console.log("[3] Agregar una tarea");
        console.log("[0] Salir");

        opcion = prompt("Opción: ");

        switch(opcion) {
            case "1":
                console.log("Ver mis tareas");
                verTareas();
                break;
            case "2":
                console.log("Buscar una tarea");
                buscarTarea();
                break;
            case "3":
                console.log("Agregar una tarea");
                agregarTarea();
                break;
            case "0":
                console.log("Salir");
                return; // salir del bucle y la aplicación
            default:
                console.log("Opción inválida");
                break;
        }
    } while(opcion !== "0")
}

export = menuPrincipal;