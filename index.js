const express = require('express');
const cors = require('cors');
const Tareasrouter = require('./routes/tareas');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/tareas', Tareasrouter);
app.listen(3000, () => {
    console.log('Servidor corriendo en el puerto 3000');
});

