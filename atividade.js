const express = require("express");
const app = express();

// rota inicial
app.get("/", (req, res) => {
    res.send("Rota de soma de produtos");
});

// rota soma
app.get("/soma/:a/:b", (req, res) => {
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const resultado = a + b;

    res.send(`Resultado: ${resultado}`);
});

const PORTA = 3000;

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});