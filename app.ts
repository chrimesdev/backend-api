const express = require("express");
const app = express();
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Swagger definition
const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Tasks API",
    version: "1.0.0",
    description: "Basic API for managing tasks",
  },
  servers: [{ url: "http://localhost:3000" }],
};

const options = {
  swaggerDefinition,
  apis: ["./app.ts"], // Path to your API docs
};

const swaggerSpec = swaggerJsdoc(options);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// In-memory task storage
let tasks = [
  { id: 1, task: "Sample Task" },
  { id: 2, task: "Another Task" },
  { id: 3, task: "More Tasks" },
  { id: 4, task: "Last Task" },
];

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get all tasks
 *     description: Retrieve a list of all tasks
 *     tags:
 *       - Tasks
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   task:
 *                     type: string
 *                     example: "Sample Task"
 */
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Create a new task
 *     description: Add a new task to the list
 *     tags:
 *       - Tasks
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               task:
 *                 type: string
 *                 example: "New Task"
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Task created successfully
 *                 tasks:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       task:
 *                         type: string
 *                         example: "New Task"
 *       400:
 *         description: Invalid input
 */
app.post("/tasks", (req, res) => {
  console.log(`body: ${JSON.stringify(req.body)}`);
  const task = req.body.task;
  tasks.push({ id: tasks.length + 1, task });
  res.status(201).json({ message: "Task created successfully", tasks });
});

/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Update a task
 *     description: Update the description of a task by its ID
 *     tags:
 *       - Tasks
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the task to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               task:
 *                 type: string
 *                 example: "Updated Task"
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Task updated successfully
 *                 tasks:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       task:
 *                         type: string
 *                         example: "Updated Task"
 *       404:
 *         description: Task not found
 */
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = req.body.task;
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex !== -1) {
    tasks[taskIndex].task = task;
    res.status(200).json({ message: "Task updated successfully", tasks });
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     description: Remove a task by its ID
 *     tags:
 *       - Tasks
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the task to delete
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Task deleted successfully
 *                 tasks:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       task:
 *                         type: string
 *                         example: "Sample Task"
 *       404:
 *         description: Task not found
 */
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter((task) => task.id !== id);
  res.status(200).json({ message: "Task deleted successfully", tasks });
});

// Run the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
