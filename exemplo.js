const express = require("espress")
const app = express();
app.get("/",(req, res) => {
    res.send("Servidor da turma de LP3 ON");
});
app.get ("/aluno", (req, res => {
    res.send("Rota do aluno funcionando");
}));
const PORTA = 3000;

app. listen(PORTA, () => {
    console.log('Servidor rodando em http://localhost:${PORTA}')
});