
import { pool } from "./DBConnection";

export async function createDB() {
  try {
    // const data = await checkTable("report");

    // if (data !== "report") {
      const connection = await pool.connect();

      const query = `SELECT datname FROM pg_database;`;

      const data = await connection.query(query);
        console.log(data);
        
      connection.release();
      return "DB is Created";
    // } else {
    //   return "Table is Present : )";
    // }
  } catch (error) {
    console.log(`Error while executing query : ${error}`);
    throw error;
  }
}
