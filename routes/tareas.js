const express = require('express');
const router = express.Router();
const { crearTarea, listarTareas, obtenerTareas, actualizarTarea, eliminarTarea } = require('../controllers/tareas');
const validarTarea = require('../middlewares/validar');

router.get('/', listarTareas);
router.get('/:id', obtenerTareas);
router.post('/', validarTarea, crearTarea);
router.put('/:id', validarTarea, actualizarTarea);
router.delete('/:id', eliminarTarea);

module.exports = router;
