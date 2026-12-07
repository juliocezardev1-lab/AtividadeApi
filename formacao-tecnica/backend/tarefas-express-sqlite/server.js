
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});

const connection = new sqlite3.Database('./database.db', (error) => {

    if (error) {
        console.log('Erro ao conectar:', error.message);
        return;
    }

    console.log('Conectado ao SQLite!');
});

connection.serialize(() => {

    connection.run(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            task TEXT,
            status TEXT
        )
    `);

});

app.get('/', (req, res) => {

    connection.all(
        'SELECT * FROM tasks',
        (err, rows) => {

            if (err) {
                console.log(err.message);
                res.send('Erro ao buscar tarefas');
                return;
            }

            res.send(rows);
        }
    );

});

app.get('/insere-poucos', (req, res) => {

    const tarefas = [
        ['Estudar Node.js', 'ativo'],
        ['Treinar academia', 'feito'],
        ['Editar vídeo', 'pendente'],
        ['Criar API', 'ativo'],
        ['Fazer deploy', 'cancelado']
    ];

    const statement = connection.prepare(
        'INSERT INTO tasks (task, status) VALUES (?, ?)'
    );

    tarefas.forEach((tarefa) => {
        statement.run(tarefa[0], tarefa[1]);
    });

    statement.finalize();

    res.send('5 tarefas inseridas com sucesso!');
});

app.get('/popula-muitos', (req, res) => {

    const tarefas = [
        'Estudar JavaScript',
        'Treinar academia',
        'Ler documentação',
        'Fazer deploy',
        'Editar vídeo',
        'Gravar conteúdo',
        'Estudar Node.js',
        'Treinar lógica',
        'Fazer backup',
        'Criar API',
        'Modelar banco',
        'Testar sistema',
        'Aprender React',
        'Estudar SQL',
        'Organizar projeto',
        'Atualizar site',
        'Responder emails',
        'Fazer reunião',
        'Planejar conteúdo',
        'Criar dashboard'
    ];

    const status = [
        'ativo',
        'feito',
        'pendente',
        'cancelado'
    ];

    const statement = connection.prepare(
        'INSERT INTO tasks (task, status) VALUES (?, ?)'
    );

    /* LOOP AUTOMÁTICO */
    for (let i = 1; i <= 200; i++) {

        const tarefaAleatoria =
            tarefas[Math.floor(Math.random() * tarefas.length)];

        const statusAleatorio =
            status[Math.floor(Math.random() * status.length)];

        statement.run(
            `${tarefaAleatoria} #${i}`,
            statusAleatorio
        );
    }

    statement.finalize();

    res.send('200 tarefas inseridas automaticamente!');
});
