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

app.use("/todos", todosRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
