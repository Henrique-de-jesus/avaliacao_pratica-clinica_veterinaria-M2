const pool = require("../db/connection");

const listarTodasConsultas = async () => {
  try{
    const query = `
      SELECT 
        c.id,
        c.animal_id,
        c.data_consulta,
        c.motivo,
        c.diagnostico,
        c.veterinario,
        a.nome AS animal_nome
      FROM consultas c
      INNER JOIN animais a ON c.animal_id = a.id
      ORDER BY c.id
    `;
    const resultado = await pool.query(query);
    return resultado.rows;
  } catch (erro) {
    throw new Error('Erro interno ao listar consultas.');
  }
};

// Tentativa de listar consultas com dados do animal (JOIN) - não implementado no Controller
/*const listarConsultasComAnimal = async () => {
  const query = `
    SELECT
      c.*,
      a.nome AS animal_nome,
      a.especie,
      a.data_nascimento,
      a.tutor_id
    FROM consultas c
    JOIN animais a ON c.animal_id = a.id
    ORDER BY c.id
  `;
  const resultado = await pool.query(query);
  return resultado.rows;
};*/

const buscarConsultaPorId = async (id) => {
  try{
    const query = `
      SELECT 
        c.id,
        c.animal_id,
        c.data_consulta,
        c.motivo,
        c.diagnostico,
        c.veterinario,
        a.nome AS animal_nome
      FROM consultas c
      INNER JOIN animais a ON c.animal_id = a.id
      WHERE c.id = $1
    `;
    const resultado = await pool.query(query, [id]);
    return resultado.rows[0];
  } catch (erro) {
    throw new Error('Erro interno ao buscar consulta.');
  }
};

const cadastrarConsulta = async ({animal_id, data_consulta, motivo, diagnostico, veterinario}) => {
  try{
    const query = 'INSERT INTO consultas (animal_id, data_consulta, motivo, diagnostico, veterinario) VALUES ($1, $2, $3, $4, $5) RETURNING *';
    const resultado = await pool.query(query, [  animal_id, data_consulta, motivo, diagnostico, veterinario]);
    return resultado.rows[0];
  } catch (erro) {
    throw new Error('Erro interno ao cadastrar consulta.');
  }
};

const atualizarConsulta = async ({animal_id, data_consulta, motivo, diagnostico, veterinario}) => {
  try{
    const query = 'UPDATE consultas SET animal_id = $1, data_consulta = $2, motivo = $3, diagnostico = $4, veterinario = $5 RETURNING *';
    const resultado = await pool.query(query, [animal_id, data_consulta, motivo, diagnostico, veterinario, id]);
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