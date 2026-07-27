const pool = require("../config/db");
async function getAllTodos() {
    const query = `SELECT
    id,
    title,
    completed,
    created_at,
    updated_at
    FROM todos
    ORDER BY created_at DESC`
        ;
    const [rows] = await pool.query(query);
    return rows;
}

async function createTodo(title) {
    const query = `
    INSERT INTO todos (title)
    VALUES (?)
    `;
    const [result] = await pool.query(query, [title]);
    return result

}
async function getTodoById(id) {
    const query = `
       SELECT id,title,completed,created_at,updated_at
       FROM todos
       WHERE id=?;
    `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
}
async function updateTodo(id, title, completed) {
    const query = `
        UPDATE todos
        SET 
        title=?,
        completed=?,
        updated_at=CURRENT_TIMESTAMP
        WHERE id=?;
    `;
    const [result] = await pool.query(query, [title, completed, id]);
    return result;
}
async function deleteTodo(id) {
    const query = `
    DELETE FROM todos
    WHERE id=?;
    `;
    const [result] = await pool.query(query, [id]);
    return result;
}
module.exports = {
    getAllTodos,
    createTodo,
    getTodoById,
    updateTodo,
    deleteTodo
};