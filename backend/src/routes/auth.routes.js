const express = require("express");
const authController = require("../controllers/auth.controller");
const { authentication } = require("../middlewares/auth.middleware");

const router = express.Router();
console.log(authentication);
console.log(authController.getCurrentUser);
router.get(
    "/me",
    authentication,
    authController.getCurrentUser
)
router.post("/register", authController.register)
router.post("/login", authController.login)

module.exports = router