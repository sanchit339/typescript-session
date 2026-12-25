import { checkTable } from "../connections/checkConnection";
import { pool } from "./DBConnection";

export async function createTable() {
  try {
    const data = await checkTable("students");

    if (data !== "students") {
      const connection = await pool.connect();

      const query = `CREATE TABLE IF NOT EXISTS  students(
                            id SERIAL PRIMARY KEY,
                            name TEXT,
                            email TEXT
                        )`;
      await connection.query(query);

      connection.release();
      return "Table is created.";

    } else {
      return "Table is Present : )";
    }
  } catch (error) {
    console.log(`Error while executing query : ${error}`);
    throw error;
  }
}
