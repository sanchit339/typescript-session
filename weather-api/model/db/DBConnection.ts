import { Pool } from "pg";

export const pool = new Pool({
    user: 'postgres',
    host : 'pgdb',
    password : 'root',
    database : 'weather',
    port: 5432,
});