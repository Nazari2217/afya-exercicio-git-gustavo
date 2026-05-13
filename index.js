const express = require('express');

const app = express();
app.use(express.json());

let livros = [];
let proximoId = 1;


app.get('/livros', (req, res) => {
    const { genero } = req.query;

    if (genero) {
        const filtrados = livros.filter(
            livro => livro.genero.toLowerCase() === genero.toLowerCase()
        );

        return res.json(filtrados);
    }

    res.json(livros);
});

app.get('/livros/:id', (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(l => l.id === id);

    if (!livro) {
        return res.status(404).json({
            mensagem: 'Livro não encontrado'
        });
    }

    res.json(livro);
});


app.post('/livros', (req, res) => {
    const { titulo, autor, ano, genero } = req.body;

    const novoLivro = {
        id: proximoId++,
        titulo,
        autor,
        ano,
        genero
    };

    livros.push(novoLivro);

    res.status(201).json(novoLivro);
});


app.put('/livros/:id', (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(l => l.id === id);

    if (!livro) {
        return res.status(404).json({
            mensagem: 'Livro não encontrado'
        });
    }

    const { titulo, autor, ano, genero } = req.body;

    livro.titulo = titulo;
    livro.autor = autor;
    livro.ano = ano;
    livro.genero = genero;

    res.json(livro);
});


app.patch('/livros/:id', (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(l => l.id === id);

    if (!livro) {
        return res.status(404).json({
            mensagem: 'Livro não encontrado'
        });
    }

    const { titulo, genero } = req.body;

    if (titulo) {
        livro.titulo = titulo;
    }

    if (genero) {
        livro.genero = genero;
    }

    res.json(livro);
});


app.delete('/livros/:id', (req, res) => {
    const id = Number(req.params.id);

    const indice = livros.findIndex(l => l.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Livro não encontrado'
        });
    }

    livros.splice(indice, 1);

    res.status(204).send();
});

// Servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});