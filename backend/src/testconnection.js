const pool = require("./config/db");
console.log("1")
async function testConnection() {
    console.log("2")
    try {
        const connection = await pool.getConnection();
        console.log("3");
        console.log("database connected successfully");
        console.log("4");
        connection.release();
    } catch (err) {
        console.log("db connection failed");
        console.log(err.message);
    }

}
console.log("5")
module.exports = testConnection;