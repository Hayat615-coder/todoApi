import express from "express";
import logger from "./middleware/logger.js";
import todosRouter from "./routes/todos.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Todo API is running" });
});

app.get("/boom", (req, res) => {
  throw new Error("Something broke");
});

app.use("/todos", todosRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(err.status || 500).json({ error: err.message });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
