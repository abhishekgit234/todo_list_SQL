const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todo.controller")
const validate = require("../middlewares/validate.middleware");
const { createTodoSchema } = require("../validations/todo.validation")


// router.get("/", async (req, res) => {
//     await res.json({
//         msg: "fetching all todos"
//     })
// })
router.get("/", todoController.getAllTodos);
router.get("/:id", todoController.getTodoById);
router.post("/", validate(createTodoSchema), todoController.createTodo);
router.put("/:id", todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);
router.delete("/", todoController.deleteAllTodos);


module.exports = router;