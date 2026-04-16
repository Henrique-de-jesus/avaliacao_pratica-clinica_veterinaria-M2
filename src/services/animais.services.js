const pool = require("../db/connection");

  const listarTodosAnimais = async () => {
  try{
    const query = `
      SELECT 
        a.id,
        a.nome,
        a.especie,
        a.data_nascimento,
        a.tutor_id,
        t.nome AS tutor_nome
      FROM animais a
      INNER JOIN tutores t ON a.tutor_id = t.id
      ORDER BY a.id
    `;
    const resultado = await pool.query(query);
    return resultado.rows;
  }catch(error){
    console.error("Erro ao listar animais", error.message);
    throw error;
  }
};


  const buscarAnimalPorId = async (id) => {
  const query = `
    SELECT 
      a.id,
      a.nome,
      a.especie,
      a.data_nascimento,
      a.tutor_id,
      t.nome AS tutor_nome
    FROM animais a
    INNER JOIN tutores t ON a.tutor_id = t.id
    WHERE a.id = $1
  `;
  const resultado = await pool.query(query, [id]);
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

  const atualizarAnimal= async (id, { nome, especie, data_nascimento, tutor_id }) => {
    try{
      const query =
        'UPDATE animais SET nome = $1, especie = $2, data_nascimento = $3, tutor_id = $4 WHERE id = $5 RETURNING *';
      const resultado = await pool.query(query, [nome, especie, data_nascimento, tutor_id, id]);
      return resultado.rows[0];
    }catch(error){
      console.error("Erro ao atualizar animal", error.message);
      throw error;
    }
};

  const excluirAnimal = async (id) => {
    try{
      await pool.query('DELETE FROM animais WHERE id = $1', [id]);
    }catch(error){
      console.error("Erro ao excluir animal", error.message);
      throw error;
    }
  };

module.exports = {
  listarTodosAnimais,
  buscarAnimalPorId,
  cadastrarAnimal,
  atualizarAnimal,
  excluirAnimal
};