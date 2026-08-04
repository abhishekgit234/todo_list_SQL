const pool = require("../config/db")

async function findUserByEmail(email) {
    const query = `
    SELECT * FROM users
    WHERE email=?;
    `;

    const [rows] = await pool.query(query, [email]);
    return rows;
}
async function createUser(name, email, password) {
    const query = `
    INSERT INTO users(name,email,password)
    VALUES(?,?,?);
    
    
    `;
    const [result] = await pool.query(query, [name, email, password]);
    return result;

}
async function findUserById(id) {

    const query = `

        SELECT
        id,
        name,
        email
        FROM users
        WHERE id=?;

    `;

    const [rows] = await pool.query(query, [id]);

    return rows[0];

}


module.exports = {
    findUserByEmail,
    createUser,
    findUserById
}