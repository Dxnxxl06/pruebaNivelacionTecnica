const tareas = require("../data/tareas");
const { v4:uuid} = require("uuid");
 

function obtenerTareas(req, res) {
    const { id } = req.params;
    const buscarTarea = tareas.find(tarea => tarea.id === id);
    if (!buscarTarea) {
        return res.status(404).json({ error: "Tarea no encontrada." });
    }
    res.json(buscarTarea);
}

function crearTarea(req, res) {
    const { titulo, descripcion, estado, prioridad, tiempoEstimado} = req.body;
    const nuevaTarea = {
        id: uuid(),
        titulo: titulo,
        descripcion: descripcion,
        estado: estado || "pendiente", 
        prioridad: prioridad || "media",
        tiempoEstimado: tiempoEstimado.toISOString() ,
        fechaCreacion: new Date().toISOString()
    }
    tareas.push(nuevaTarea); 
    res.status(201).json(nuevaTarea);
};

function listarTareas(req, res) {
    if (req.query.estado) {
    const tareasFiltradas = tareas.filter(tarea => tarea.estado === req.query.estado);
    return res.json(tareasFiltradas);
    } else {
    res.json(tareas);
    }
}

function actualizarTarea(req, res) {
    const { id } = req.params;
    const { titulo, descripcion, estado, prioridad, tiempoEstimado } = req.body;
    const buscarTareaArray = tareas.findIndex(tareas => tareas.id === id);
    if (buscarTareaArray === -1) {
        return res.status(404).json({ error: "La tarea no existe."});
    } 
    const descripcionFinal = descripcion || tareas[buscarTareaArray].descripcion;
    if (estado === "completada" && !descripcionFinal) {
        return res.status(422).json({ error: "No se puede marcar como completada una tarea sin descripción." });
    }
    tareas[buscarTareaArray] = {
        ...tareas[buscarTareaArray],
        estado: estado || tareas[buscarTareaArray].estado,
        titulo: titulo || tareas[buscarTareaArray].titulo,
        descripcion: descripcionFinal,
        prioridad: prioridad || tareas[buscarTareaArray].prioridad,
        tiempoEstimado: tiempoEstimado || tareas[buscarTareaArray].tiempoEstimado,
    };
    res.status(200).json(tareas[buscarTareaArray])
}

function eliminarTarea(req, res) {
    const { id } = req.params;
    const buscarTareaArray = tareas.findIndex(tareas => tareas.id === id);
    if (buscarTareaArray === -1) {
        return res.status(404).json({ error: "Tarea no encontrada." });
    }
    tareas.splice(buscarTareaArray, 1);
    res.status(204).send();
}



module.exports = {
    obtenerTareas,
    crearTarea,
    listarTareas,
    actualizarTarea,
    eliminarTarea
};

