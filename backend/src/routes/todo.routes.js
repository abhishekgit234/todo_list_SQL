const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todo.controller")
const validate = require("../middlewares/validate.middleware");
const { createTodoSchema } = require("../validations/todo.validation")
const { authentication } = require("../middlewares/auth.middleware")


// router.get("/", async (req, res) => {
//     await res.json({
//         msg: "fetching all todos"
//     })
// })
router.get("/", authentication, todoController.getAllTodos);
router.get("/:id", authentication, todoController.getTodoById);
router.post("/", authentication, validate(createTodoSchema), todoController.createTodo);
router.put("/:id", authentication, todoController.updateTodo);
router.delete("/:id", authentication, todoController.deleteTodo);
router.delete("/", authentication, todoController.deleteAllTodos);


module.exports = router;