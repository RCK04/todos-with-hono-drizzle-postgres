import { Hono } from "hono";
import { getTodosByUserId } from "./db/queries";
import { UUID } from "crypto";

const app = new Hono();

app.get("/todos", async (c) => {
  const userId = c.req.query("userId");

  if (!userId) return c.json({ error: "No user id provided" }, 400);

  try {
    const todos = await getTodosByUserId(userId as UUID);
    return c.json(todos, 200);
  } catch (error) {
    console.error('Error fetching todos: ', error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default app;
