import { checkTable } from "../connections/checkConnection";
import { pool } from "./DBConnection";

export async function createTable() {
  try {
    // const data = await checkTable("report");

    // if (data !== "report") {
      const connection = await pool.connect();

      const query = `CREATE TABLE IF NOT EXISTS report (
                        id SERIAL PRIMARY KEY,
                        city TEXT UNIQUE,
                        temperature DECIMAL(4 , 2)
                    )`;

      await connection.query(query);

      connection.release();
      return "Table is created.";
    // } else {
    //   return "Table is Present : )";
    // }
  } catch (error) {
    console.log(`Error while executing query : ${error}`);
    throw error;
  }
}
