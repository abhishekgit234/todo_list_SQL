const { success } = require("zod");
const todomodel = require("../models/todo.model");

async function getAllTodos(req, res) {
    try {
        const userId = req.user.id;
        const todos = await todomodel.getAllTodos(userId);
        res.status(200).json({
            success: true,
            count: todos.length,
            data: todos

        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "failed to fetch todos"
        });
    }

}
async function createTodo(req, res) {
    try {
        const userId = req.user.id;
        const { title } = req.body;
        // if (!title || title.trim() === "") {
        //     return res.status(400).json({
        //         success: false,
        //         message: "title is required"
        //     });
        // }   //instead of this we hAVE created validation middleware which checks our request and process 
        const result = await todomodel.createTodo(title, userId);
        return res.status(201).json({
            success: true,
            message: "todo created successfully",
            id: result.insertId
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "failed to create todo"
        });
    }
}
async function getTodoById(req, res) {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const todo = await todomodel.getTodoById(id, userId);
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }
        return res.status(200).json({
            success: true,
            data: todo
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "failed to fetch todo"
        });
    }
}
async function updateTodo(req, res) {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const { title, completed, is_pinned } = req.body;
        if (!title || title.trim() === "") {
            return res.status(404).json({
                success: false,
                message: "title is required"
            })
        }
        const result = await todomodel.updateTodo(id, title, completed, is_pinned, userId);
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "todo not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "updated todo successfully",
            data: result

        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "failed to update"
        })

    }
}
async function deleteTodo(req, res) {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const result = await todomodel.deleteTodo(id, userId);
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "not found todo"
            });
        }
        return res.status(200).json({
            success: true,
            message: "deleted todos successfully"
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "error cause"
        })
    }
}
async function deleteAllTodos(req, res) {
    try {
        const userId = req.user.id;
        const result = await todomodel.deleteAllTodos(userId);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "todo are not there"
            });

        }
        return res.status(200).json({
            success: true,
            message: "all todos are deleted successfully",

            data: result.data
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "failed to delete"
        })
    }
}
module.exports = {
    getAllTodos,
    createTodo,
    getTodoById,
    updateTodo,
    deleteTodo,
    deleteAllTodos
};