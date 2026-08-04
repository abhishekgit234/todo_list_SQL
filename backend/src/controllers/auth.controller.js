const { success } = require("zod");
const authModel = require("../models/auth.model")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt")

async function register(req, res) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }
        const user = await authModel.findUserByEmail(email);
        if (user.length > 0) {
            return res.status(409).json({
                success: false,
                message: "user already exist"
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await authModel.createUser(name, email, hashedPassword);
        if (result.affectedRows === 1) {
            return res.status(201).json({
                success: true,
                message: "user registered successfully",
                data: result
            })
        }
        return res.status(500).json({
            success: false,
            message: "failed to registered"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })

    }

}
async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }
        const user = await authModel.findUserByEmail(email);
        if (user.length === 0) {
            return res.status(401).json({
                success: false,
                message: "user not registered"
            })

        }
        const isMatch = await bcrypt.compare(password, user[0].password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "password incorrect"
            })
        }
        const token = jwt.sign({
            id: user[0].id,
            email: user[0].email
        }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        })

        return res.status(201).json({
            success: true,
            message: "logged in successfully",
            token
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }



}

async function getCurrentUser(req, res) {

    try {

        const user = await authModel.findUserById(
            req.user.id
        );

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({

            success: true,

            user

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

}



module.exports = { register, login, getCurrentUser }