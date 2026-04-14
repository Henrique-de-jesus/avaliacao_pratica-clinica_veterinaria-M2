const pool = require("../db/connection");

const listarTodasConsultas = async () => {
  try{
    const resultado = await pool.query('SELECT * FROM consultas ORDER BY id');
    return resultado.rows;
  } catch (erro) {
    throw new Error('Erro interno ao listar consultas.');
  }
};

const buscarConsultaPorId = async (id) => {
  try{
    const resultado = await pool.query('SELECT * FROM consultas WHERE id = $1', [id]);
    return resultado.rows[0];
  } catch (erro) {
    throw new Error('Erro interno ao buscar consulta.');
  }
};

const cadastrarConsulta = async ({animal_id, data_consulta, motivo, diagnostico, veterinario_id}) => {
  try{
    const query = 'INSERT INTO consultas (data, hora, animal_id, veterinario_id) VALUES ($1, $2, $3, $4) RETURNING *';
    const resultado = await pool.query(query, [  animal_id, data_consulta, motivo, diagnostico, veterinario_id]);
    return resultado.rows[0];
  } catch (erro) {
    throw new Error('Erro interno ao cadastrar consulta.');
  }
};

const atualizarConsulta = async (id, {animal_id, data_consulta, motivo, diagnostico, veterinario_id}) => {
  try{
    const query = 'UPDATE consultas SET data = $1, hora = $2, animal_id = $3, veterinario_id = $4 WHERE id = $5 RETURNING *';
    const resultado = await pool.query(query, [animal_id, data_consulta, motivo, diagnostico, veterinario_id, id]);
    return resultado.rows[0];
  } catch (erro) {
    throw new Error('Erro interno ao atualizar consulta.');
  }
};

const excluirConsulta = async (id) => {
  try{
    await pool.query('DELETE FROM consultas WHERE id = $1', [id]);
  } catch (erro) {
    throw new Error('Erro interno ao excluir consulta.');
  }
};

module.exports = {
  listarTodasConsultas,
  buscarConsultaPorId,
  cadastrarConsulta,
  atualizarConsulta,
  excluirConsulta
};