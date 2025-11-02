import fs from "fs";
export function addTask(id, description) {
    return {
        id: id,
        description: description,
        status: "todo",
        createdAt: new Date().toLocaleString()
    };
}

export function updateTask(data, idRequerido, newDescription) {
    const posicionTarea = data.findIndex((tarea) => tarea.id === idRequerido);
    if (posicionTarea !== -1) {
        data[posicionTarea].description = newDescription;
        data[posicionTarea].updatedAt = new Date().toLocaleString();
        return data;
    } else {
        return "Task not found";
    }
}

export function deleteTask(data, idRequerido) {
    const posicionTarea = data.findIndex((tarea) => tarea.id === idRequerido);
    if (posicionTarea !== -1) {
        data.splice(posicionTarea, 1);
        return data;
    } else {
        return "Task not found";
    }
}

export function markATask(data, idRequerido, status) {
    const posicionTarea = data.findIndex((tarea) => tarea.id === idRequerido);
    if (posicionTarea !== -1) {
        if (status === "mark-in-progress") {
            data[posicionTarea].status = "in-progress";
            data[posicionTarea].updatedAt = new Date().toLocaleString();
            return data;
        } else if (status === "mark-done") {
            data[posicionTarea].status = "done";
            data[posicionTarea].updatedAt = new Date().toLocaleString();
            return data;
        }
    } else {
        return "Task not found";
    }
}

export async function listTasks(encoding = "utf-8", path = "./Tasks.json") {
    try {
        const texto = await fs.promises.readFile(path, encoding); //Leemos el texto interno y esperamos a que se resuelva la promesa
        const data = JSON.parse(texto); //Convertimos el texto a un objeto JSON
        return data;
    } catch (error) {
        console.log("Error", error);
    }
}