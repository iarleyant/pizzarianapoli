const express = require("express");
const { DatabaseSync } = require("node:sqlite");

const porta = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// BANCO DE DADOS
const db = new DatabaseSync("cafe.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS carrinho (
        id          INTEGER PRIMARY KEY,
        nome        TEXT    NOT NULL,
        preco       REAL    NOT NULL,
        imagem      TEXT,
        quantidade  INTEGER NOT NULL
    )
`);

// LER O CARRINHO
app.get("/api/carrinho", (req, res) => {
    const itens = db.prepare("SELECT * FROM carrinho").all();
    res.json(itens);
});

// SALVAR O CARRINHO (substitui tudo)
app.put("/api/carrinho", (req, res) => {
    const itens = req.body;

    if (!Array.isArray(itens)) {
        return res.status(400).json({ ok: false, erro: "O corpo precisa ser uma lista de itens" });
    }

    const inserir = db.prepare(
        "INSERT INTO carrinho (id, nome, preco, imagem, quantidade) VALUES (?, ?, ?, ?, ?)"
    );

    try {
        db.exec("BEGIN");
        db.exec("DELETE FROM carrinho");

        for (const item of itens) {
            inserir.run(item.id, item.nome, item.preco, item.imagem ?? null, item.quantidade);
        }

        db.exec("COMMIT");
        res.json({ ok: true });
    } catch (erro) {
        db.exec("ROLLBACK");
        console.error("Erro ao salvar o carrinho:", erro.message);
        res.status(500).json({ ok: false, erro: "Não foi possível salvar o carrinho" });
    }
});

// INICIAR O SERVIDOR
app.listen(porta, (erro) => {
    if (erro) {
        console.error(`Não foi possível iniciar na porta ${porta}: ${erro.message}`);
        return;
    }

    console.log(`Servidor rodando em http://localhost:${porta}`);
});
