import express from 'express';

const app = express()
app.use(express.json())

let notas = []

app.post('/notas', (req, res) => {
    const { titulo, descripcion, estado } = req.body

    if (!titulo || !descripcion || !estado) {
        return res.status(400).json({
            error: "Faltan datos (titulo, descripcion, estado)"
        })
    }

    const nuevoNota = {
        id: Date.now(),
        titulo,
        descripcion,
        estado
    }

    notas.push(nuevoNota)

    res.status(201).json(nuevoNota);
})

app.get('/notas', (req, res) => {
    res.json(notas)
})

app.put('/notas/:id', (req, res) => {
    const { id } = req.params
    const { titulo, descripcion, estado } = req.body

    const existe = notas.some(n => n.id == id);

    if (!existe) {
        return res.status(404).json({ error: "Nota no encontrado" })
    }

    notas = notas.map(n =>
        n.id == id ? { ...n, titulo, descripcion, estado } : n
    )

    res.json({ msg: "Nota actualizado"})
})

app.delete('/notas/:id', (req, res) => {
    const { id } = req.params

    const existe = notas.some(n => n.id == id)

    if (!existe) {
        return res.status(404).json({ error: "Nota no encontrado" })
    }

    notas = notas.filter(n => n.id != id)

    res.json({ msg: "Nota eliminado"})
})

app.get('/notas/pendientes', (req, res) => {
    const filtrados = notas.filter(n => n.estado === 'pendiente')
    res.json(filtrados)
})

app.get('/notas/encurso', (req, res) => {
    const filtrados = notas.filter(n => n.estado === 'en curso')
    res.json(filtrados)
})

app.get('/notas/completados', (req, res) => {
    const filtrados = notas.filter(n => n.estado === 'completado')
    res.json(filtrados)
})

app.put('/notas/:id/estado', (req, res) => {
    const { id } = req.params
    const { estado } = req.body

    if (!estado) {
        return res.status(400).json({ error: "Debe enviar el estado" })
    }

    const existe = notas.some(n => n.id == id);

    if (!existe) {
        return res.status(404).json({ error: "Nota no encontrado" })
    }

    notas = notas.map(n =>
        n.id == id ? { ...n, estado } : n
    )

    res.json({ msg: "Estado actualizado" })
})

app.listen(4000, () => {
    console.log("Servidor corriendo en http://localhost:4000/notas")
})