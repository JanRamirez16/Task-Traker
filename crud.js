export function addTask(id, description){
    return {
        id: id,
        description: description,
        status: "todo",
        createdAt: new Date().toLocaleString()
    };
}

