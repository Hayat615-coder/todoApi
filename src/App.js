import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Todo API is running" });
});

app.get("/todos", (req, res) => {
  res.status(200).json(todos);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  return res.status(200).json(todo);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});