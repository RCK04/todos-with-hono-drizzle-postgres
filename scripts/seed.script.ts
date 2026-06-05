import * as schema from "../src/db/schema";
import { reset, seed } from "drizzle-seed";
import { db, pool } from "../src/db/db";

export const seedDb = async () => {
  await reset(db, schema);

  await seed(db, schema).refine((funcs) => ({
    usersTable: {
      columns: {
        age: funcs.int({ minValue: 0, maxValue: 120 }),
      },
      count: 10,
      with: {
        todosTable: 10,
      },
    },

    todosTable: {
      columns: {
        title: funcs.valuesFromArray({
          values: [
            "Buy groceries",
            "Walk the dog",
            "Read a book",
            "Write code",
            "Go to the Gym",
            "Go for a run",
          ],
        }),
        description: funcs.valuesFromArray({
          values: [
            "Buy milk, eggs, and bread from the store.",
            "Take the dog for a walk in the park.",
            "Read a chapter of a book before bed.",
            "Work on a coding project for an hour.",
            "Go to the gym for a workout session.",
            "Go for a run around the neighborhood.",
          ],
        }),
      },
    },
  }));
};

seedDb()
  .then(() => {
    console.log("Database seeded successfully");
    pool.end();
  })
  .catch((error) => {
    console.log(error);
    return pool.end();
  });
