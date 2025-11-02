import fs from "fs";
import { addTask, updateTask, deleteTask, markATask, listTasks } from "./crud.js";
const camino = process.argv;

async function validarCli(argumentos) {
    if (argumentos[2] !== undefined) {
        const idRequerido = parseInt(argumentos[3]);
        let data, res;
        switch (argumentos[2]) {
            case "add":
                await validarArchivo();
                const description = argumentos[3];
                data = await listTasks(); //Leemos el texto interno y esperamos a que se resuelva la promesa
                const tamanoArray = data.length;

                if (tamanoArray !== 0) {
                    /*Obtener el ultimo id y sumarle 1 para incrementar */
                    const nuevoId = data[data.length - 1].id + 1;
                    const agregarTarea = addTask(nuevoId, description);
                    data.push(agregarTarea); //Agregamos una nueva tarea al final del arreglo
                    await creandoJson(data);
                    console.log(`Task added successfully (ID: ${nuevoId})`);
                } else {
                    const nuevoId = 1;
                    const agregarTarea = addTask(nuevoId, description);
                    data.push(agregarTarea);
                    await creandoJson(data);
                    console.log(`Task added successfully (ID: ${nuevoId})`);
                }
                break;
            case "update":
                const newDescription = argumentos[4];
                data = await listTasks();
                res = updateTask(data, idRequerido, newDescription);

                if (typeof res === "object") {
                    await creandoJson(res);
                } else {
                    console.log(res);
                }
                break;
            case "delete":
                data = await listTasks();
                res = deleteTask(data, idRequerido);

                if (typeof res === "object") {
                    await creandoJson(res);
                } else {
                    console.log(res);
                }

                break;
            case "mark-in-progress":
                data = await listTasks();
                res = markATask(data, idRequerido, argumentos[2]);
                if (typeof res === "object") {
                    await creandoJson(res);
                } else {
                    console.log(res);
                }
                break;
            case "mark-done":
                data = await listTasks();
                res = markATask(data, idRequerido, argumentos[2]);
                if (typeof res === "object") {
                    await creandoJson(res);
                } else {
                    console.log(res);
                }
                break;
            case "list":
                data = await listTasks();
                if (argumentos[3] === undefined) {
                    for (let i = 0; i < data.length; i++) {
                        const llave = Object.keys(data[i]);
                        console.log(`--------------------------------------`);
                        console.log(`#${data[i].id}  ${data[i].description}`);
                        for (let j = 2; j < llave.length; j++) {
                            /*En la parte de data[i][llave[j]], colcamos [llave[j]] en corchetes,
                            para que sea dinamico*/
                            console.log(`${llave[j]}: ${data[i][llave[j]]}`);
                        }
                        console.log("\n");
                    }
                } else if (argumentos[3] === "done") {
                    listTasksStatus(data, argumentos[3]);
                } else if (argumentos[3] === "todo") {
                    listTasksStatus(data, argumentos[3]);
                } else if (argumentos[3] === "in-progress") {
                    listTasksStatus(data, argumentos[3]);
                } else {
                    console.log("");
                }
                break;
            default:
                console.log("Comando no reconocido");
                break;
        }
    } else {
        console.log("Debes colocar algun comando despues de task-cli");
    }
}

async function creandoJson(books = [], encoding = "utf-8", path = "./Tasks.json") {
    /*Convierte el json a  un tipo de texto especifico */
    const jsonData = JSON.stringify(books, null, 2);
    await fs.promises.writeFile(path, jsonData, encoding);
}

async function validarArchivo() {
    try {
        await fs.promises.lstat("./Tasks.json");
    } catch (error) {
        if (error.code === "ENOENT") {
            await creandoJson();
        }
    }
}

function listTasksStatus(data, status) {
    for (let i = 0; i < data.length; i++) {
        if (data[i].status === status) {
            console.log(`--------------------------------------`);
            console.log(`#${data[i].id}  ${data[i].description}`);
            console.log(`Status: ${data[i].status}`);
            console.log("\n");
        }
    }
}
validarCli(camino);
