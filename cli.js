import fs from 'fs';
import { addTask } from './crud.js';
const camino = process.argv;



async function validarCli(argumentos) {

    if (argumentos[2] !== undefined) {

        switch (argumentos[2]) {
            case 'add':
                await validarArchivo();
                const description = argumentos[3];
                const encoding = 'utf-8';
                const path = './Tasks.json';
                try{
                    const texto = await fs.promises.readFile(path, encoding); //Leemos el texto interno y esperamos a que se resuelva la promesa
                    const data = JSON.parse(texto); //Convertimos el texto a un objeto JSON
                    const tamanoArray = data.length;

                    if (tamanoArray !== 0) {
                        /*Obtener el ultimo id y sumarle 1 para incrementar */
                        const nuevoId = data[data.length - 1].id + 1;
                        const agregarTarea = addTask(nuevoId, description);
                        data.push(agregarTarea); //Agregamos la nueva tarea al array de tareas
                        await creandoJson(data);
                        console.log(`Task added successfully (ID: ${nuevoId})`)
                    }else{
                        const nuevoId = 1;
                        const agregarTarea = addTask(nuevoId, description);
                        data.push(agregarTarea);
                        await creandoJson(data);
                        console.log(`Task added successfully (ID: ${nuevoId})`)
                    }
                } catch(error){
                    console.log('Error', error);
                }

                break;
            case 'update':
                console.log('Actualizando tarea');
                break;
            case 'delete':
                console.log('Eliminando tarea');
                break;
            default:
                console.log('Comando no reconocido');
                break;
        }
    } else {
        console.log('Debes colocar algun comando despues de task-cli');
    }

}

async function creandoJson(books = [], encoding = 'utf-8', path = './Tasks.json') {
    /*Convierte el json a  un tipo de texto especifico */
    const jsonData = JSON.stringify(books, null, 2);
    await fs.promises.writeFile(path, jsonData, encoding);
}

async function validarArchivo() {
    try {
        await fs.promises.lstat('./Tasks.json');
    } catch (error) {
        if (error.code === 'ENOENT') {
            await creandoJson();
        }
    }
}
validarCli(camino);