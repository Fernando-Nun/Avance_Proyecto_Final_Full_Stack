const express = require('express');
const app = express();
const PORT = 3000;

let reclusos = [];
let contId = 1;

app.use(express.json());

app.get('/reclusos', (req, res) => {
    const estadoFiltro = req.query.estado;
    if (estadoFiltro) {
        const reclusosFiltrados = reclusos.filter(recluso => recluso.estado === estadoFiltro);
        if (reclusosFiltrados.length === 0) {
            return res.status(404).json({
                error: `No hay reclusos con estado '${estadoFiltro}'`
            });
        }
        return res.json(reclusosFiltrados);
    }
    if (reclusos.length === 0) {
        return res.status(404).json({
            error: 'No hay reclusos registrados'
        });
    }
    res.json(reclusos);
});

app.post('/reclusos', (req, res) => {
    const { nombre, delito, fechaIngreso } = req.body;
    if (!nombre || !delito || !fechaIngreso) {
        return res.status(400).json({
            error: 'Faltan datos obligatorios'
        });
    }
    const nuevoRecluso = {
        id: contId++,
        nombre,
        delito,
        fechaIngreso,
        estado: 'Activo'
    };
    reclusos.push(nuevoRecluso);
    res.status(201).json(nuevoRecluso);
});

app.put('/reclusos/:id', (req, res) => {
  const id = Number(req.params.id);
  const recluso = reclusos.find(r => r.id === id);

  if (!recluso) {
      return res.status(404).json({ error: "Recluso no encontrado" });
  } 

  const { nombre, delito, fechaIngreso, estado } = req.body;

  const estadosValidos = ["Activo", "Liberado"];
  if (estado && !estadosValidos.includes(estado)) {
    return res.status(400).json({ error: "Estado inválido" });
  }

  if (nombre !== undefined) recluso.nombre = nombre;
  if (delito !== undefined) recluso.delito = delito;
  if (fechaIngreso !== undefined) recluso.fechaIngreso = fechaIngreso;
  if (estado !== undefined) recluso.estado = estado;

  res.json(recluso);
});



app.delete('/reclusos/:id', (req, res) => {
    const id = Number(req.params.id);

    if (id === 0) {
        return res.status(400).json({
            error: 'ID inválido'
        });
    }

    const reclusoIndex = reclusos.findIndex(r => r.id === id);

    if (reclusoIndex === -1) {
        return res.status(404).json({
            error: 'Recluso no encontrado'
        });
    }

    reclusos.splice(reclusoIndex, 1);
    res.status(200).send("Recluso eliminado correctamente");
});

app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
})