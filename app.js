    const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Servidor funcionando manga de cokemones ');
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});