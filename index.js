const express = require('express');
const cors = require('cors');
const Tareasrouter = require('./routes/tareas');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/tareas', Tareasrouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

