const estado = ["pendiente", "en_progreso", "completada"];
const prioridad = ["baja", "media", "alta"];

function validarTarea(req, res, next) {

    if (!req.body.titulo || req.body.titulo === "") {
        return res.status(400).json({ error: "El título de la tarea no puede estar vacío." });
    }
    if (req.body.estado && !estado.includes(req.body.estado)) {
        return res.status(400).json({ error: " El estado de la tarea no es válido. Los estados válidos son: pendiente, en_progreso, completada." });
    } 
    if (req.body.prioridad && !prioridad.includes(req.body.prioridad)) {
        return res.status(400).json({ error: "La prioridad de la tarea no es válida. Las prioridades válidas son: baja, media, alta." });

    }
    const { tiempoEstimado } = req.body;
    if (tiempoEstimado !== undefined && (typeof tiempoEstimado !== "number" || !Number.isFinite(tiempoEstimado) || tiempoEstimado <= 0)) {
        return res.status(400).json({ error: "El tiempo estimado debe ser un número positivo (minutos)." });
    }
    next();

}

module.exports = validarTarea;