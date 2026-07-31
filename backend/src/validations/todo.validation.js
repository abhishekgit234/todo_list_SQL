const { z } = require("zod");
const createTodoSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Title is required")
        .max(255, "Title is too long")
});
module.exports = {
    createTodoSchema
};