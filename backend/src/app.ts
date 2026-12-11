// Futura configuracao da aplicacao Express.

import pool from './config/database.js';

async function testarConexao() {
    try {
        const result = await pool.query("SELECT NOW()");
                console.log("Conexão realizada com sucesso!");
                console.log("Horário do PostgreSQL:", result.rows[0]);

    } catch (error) {
        console.error("Erro ao testar conexão com o banco de dados:", error);

    } finally {
        await pool.end();
    }
}

testarConexao();

async function consultarClientes() {
    try {
        const clienteResult = await pool.query(
            "SELECT * FROM atendimentos_leads"
        )
        console.log("Clientes encontrados:", clienteResult.rows);

    } catch (error) {
        console.error("Erro ao consultar clientes:", error);
    }
}

consultarClientes();