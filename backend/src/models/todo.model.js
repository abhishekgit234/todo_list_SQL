const pool = require("../config/db");
async function getAllTodos(userId) {
    const query = `SELECT
    id,
    title,
    completed,
    is_pinned,
    created_at,
    updated_at
    

    FROM todos
    WHERE user_id=?
    ORDER BY created_at DESC`
        ;
    const [rows] = await pool.query(query, [userId]);
    return rows;
}

async function createTodo(title, userId) {
    const query = `
    INSERT INTO todos (title,user_id)
    VALUES (?,?)
    `;
    const [result] = await pool.query(query, [title, userId]);
    return result

}
async function getTodoById(id, userId) {
    const query = `
       SELECT id,title,completed,created_at,updated_at
       FROM todos
       WHERE id=? AND user_id=?;
    `;
    const [rows] = await pool.query(query, [id, userId]);
    return rows[0];
}
async function updateTodo(id, title, completed, is_pinned, userId) {
    const query = `
        UPDATE todos
        SET 
        title=?,
        completed=?,
        is_pinned=?,
        updated_at=CURRENT_TIMESTAMP
        WHERE id=? AND user_id=?;
    `;
    const [result] = await pool.query(query, [title, completed, is_pinned, id, userId]);
    return result;
}
async function deleteTodo(id, userId) {
    const query = `
    DELETE FROM todos
    WHERE id=? AND user_id=?;
    `;
    const [result] = await pool.query(query, [id, userId]);
    return result;
}
async function deleteAllTodos(userId) {
    const query = `
    DELETE FROM todos
    WHERE user_id=?;
    
    `;
    const [result] = await pool.query(query, [userId]);
    return result;
}
module.exports = {
    getAllTodos,
    createTodo,
    getTodoById,
    updateTodo,
    deleteTodo,
    deleteAllTodos
};