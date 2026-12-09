import express from "express";
import logger from "./middleware/logger.js";
import requireKey from "./middleware/requireKey.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

const todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Todo API is running" });
});

app.get("/todos", (req, res) => {
  const { done } = req.query;
  let filteredTodos = todos;

  if (done === "true") {
    filteredTodos = todos.filter((todo) => todo.done);
  } else if (done === "false") {
    filteredTodos = todos.filter((todo) => !todo.done);
  }

  res.status(200).json(filteredTodos);
});

app.post("/todos", (req, res) => {
  const { title } = req.body ?? {};

  if (typeof title !== "string" || title.length === 0) {
    return res.status(400).json({ error: "title is required" });
  }

  if (title.length < 3) {
    return res
      .status(400)
      .json({ error: "title must be at least 3 characters" });
  }

  const todo = { id: nextId, title, done: false };
  nextId += 1;
  todos.push(todo);

  return res.status(201).json(todo);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  return res.status(200).json(todo);
});

app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const updates = req.body ?? {};
  const hasTitle = Object.prototype.hasOwnProperty.call(updates, "title");
  const hasDone = Object.prototype.hasOwnProperty.call(updates, "done");

  if (hasTitle && (typeof updates.title !== "string" || updates.title.length === 0)) {
    return res.status(400).json({ error: "title is required" });
  }

  if (hasTitle && updates.title.length < 3) {
    return res
      .status(400)
      .json({ error: "title must be at least 3 characters" });
  }

  if (hasDone && typeof updates.done !== "boolean") {
    return res.status(400).json({ error: "done must be true or false" });
  }

  if (hasTitle) {
    todo.title = updates.title;
  }

  if (hasDone) {
    todo.done = updates.done;
  }

  return res.status(200).json(todo);
});

app.delete("/todos/:id", requireKey, (req, res) => {
  const id = Number(req.params.id);
  const todoIndex = todos.findIndex((item) => item.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos.splice(todoIndex, 1);
  return res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
