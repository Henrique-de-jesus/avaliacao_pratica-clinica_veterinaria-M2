const pool = require("../db/connection");

const listarTodosAnimais = async () => {
  try{
    const resultado = await pool.query('SELECT * FROM animais ORDER BY id');
    return resultado.rows;
  }catch(error){
    console.error("Erro ao listar animais", error.message);
    throw error;
  }
};


const buscarAnimalPorId = async (id) => {
  const resultado = await pool.query('SELECT * FROM animais WHERE id = $1', [id]);
  return resultado.rows[0] || null;
};

const cadastrarAnimal = async ({ nome, especie, data_nascimento, tutor_id }) => {
  try{
    const query =
      'INSERT INTO animais (nome, especie, data_nascimento, tutor_id) VALUES ($1, $2, $3, $4) RETURNING *';
    const resultado = await pool.query(query, [nome, especie, data_nascimento, tutor_id]);
    return resultado.rows[0];
  }catch(error){
    console.error("Erro ao cadastrar animal", error.message);
    throw error;
  }
};

module.exports = {
  listarTodosAnimais,
  buscarAnimalPorId,
  cadastrarAnimal
};