const jwt = require("jsonwebtoken");
const { success } = require("zod");
require("dotenv").config()

function authentication(req, res, next) {
    console.log("0")
    const authHeader = req.headers.authorization;
    console.log(authHeader)
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "access denied"
        })
    }
    console.log("1")

    const token = authHeader.split(" ")[1];
    console.log("token : ", token)
    try {
        console.log("2")
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        console.log(decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({
            success: false,
            message: "invalid token"
        })
    }

}
module.exports = { authentication }