import fs from 'fs';
const camino = process.argv;



async function validarCli(argumentos){

    if(argumentos[2] !== undefined){
        try{
            fs.lstatSync('./Tasks.json');

            switch(argumentos[2]){
                case 'add':
                    const encoding = 'utf-8';
                    const path = './Tasks.json';
                    const texto = await fs.promises.readFile(path, encoding); //Leemos el texto interno y esperamos a que se resuelva la promesa
                    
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
        }catch(error){
            if (error.code === 'ENOENT') {
                /*Convierte el json a texto */
                const books = {
                    titulo: "Ejemplo de JSON",
                    genero: "Pruebas",
                    pagina: 1,
                    autores: ["Node.js", "Programación"]
                };
                const jsonData = JSON.stringify(books, null, 2); 
                const encoding = 'utf-8';
                const path = './Tasks.json';
                await fs.promises.writeFile(path, jsonData, encoding);
                
            }
        }
    }else{
        console.log('Debes colocar algun comando despues de task-cli');
    }
}

function addTask(){

}
validarCli(camino);

/*  async function creandoArchivo(){
            const task1 = {
                id: 1,
                title: 'Mi primer tarea',
                completed: false
            };
            const hola = await fs.promises.writeFile('./tareas/tarae5.json', JSON.stringify(task1, null, 2), 'utf8', (err) => {
                if (err) console.error(err);
                else console.log('Archivo guardado');
            });
            
}
        creandoArchivo();
 */