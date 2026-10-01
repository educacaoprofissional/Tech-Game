const sqlite3 = require("sqlite3").verbose();
const { table } = require("console");
const { create } = require("domain");
const { exists } = require("fs");
const path = require("path");

const caminhoBanco = path.join(__dirname, "projeto.db");
const db = new sqlite3.Database(caminhoBanco, (erro)=>{
    if (erro) {
        console.error("Erro ao Conectar ao Banco de Dados:", erro.message);}
        else{ 
            console.log ("Banco SQlite conectado.");
        }

});


db.serialize(()=>{

    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTERGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL,
            senha TEXT NOT NULL
        )
    `);
});