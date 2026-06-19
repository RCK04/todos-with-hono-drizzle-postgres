import { describe, expect, it, beforeEach, afterEach, mock } from "bun:test";

import { insertTodo, getTodosByUserId, NewTodo, insertUser } from "./queries";
import {
  createTestDb,
  destroyTestDb,
  TestDbContext,
} from "../test/setup-test-db";

let context: TestDbContext;

beforeEach(async () => {
  context = await createTestDb();

  await mock.module("../db/db.ts", () => ({
    db: context.db,
  }));
});

afterEach(async () => {
  await destroyTestDb(context);
});

describe("insertTodo", () => {
  it("should insert a todo into the database", async () => {
    const userId = await insertUser("test@gmail.com", "password123!");

    const newTodo: NewTodo = {
      userId: userId,
      title: "Test Todo",
      description: "This is a test todo",
    };
    const todo = await insertTodo(newTodo);

    expect(todo.id).toBeDefined();
    expect(todo.userId).toBe(newTodo.userId);
  });
});

describe("getUsersById", () => {
  it("should return todos for a given user id", async () => {
    const userId = await insertUser("test@gmail.com", "password123!");

    const newTodo1: NewTodo = {
      userId: userId,
      title: "Test Todo 1 ",
      description: "This is a test todo",
    };

    const newTodo2: NewTodo = {
      userId: userId,
      title: "Test Todo 2 ",
      description: "This is a test todo",
    };

    await insertTodo(newTodo1);
    await insertTodo(newTodo2);

    const todos = await getTodosByUserId(userId);
    console.log(todos);

    expect(todos.length).toBe(2);
    expect(todos[0].userId).toBe(userId);
    expect(todos[1].userId).toBe(userId);
  });
});
