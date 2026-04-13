const pool = require("../db/connection");

const listarTodosTutores = async () => {
  try{
    const resultado = await pool.query('SELECT * FROM tutores ORDER BY id');
    return resultado.rows;
  }catch(error){
    console.error("Erro ao listar tutores", error.message);
    throw error;
  }
};


const buscarTutorPorId = async (id) => {
  const resultado = await pool.query('SELECT * FROM tutores WHERE id = $1', [id]);
  return resultado.rows[0] || null;
};

const cadastrarTutor = async ({ nome, telefone, email }) => {
  try{
    const query =
      'INSERT INTO tutores (nome, email, telefone) VALUES ($1, $2, $3) RETURNING *';
    const resultado = await pool.query(query, [nome, telefone, email]);
    return resultado.rows[0];
  }catch(error){
    console.error("Erro ao cadastrar tutor", error.message);
    throw error;
  }
};

module.exports = {
  listarTodosTutores,
  buscarTutorPorId,
  cadastrarTutor
};