import { pool } from "../../../model/db/DBConnection";
import { QueryResult } from "pg";

interface Student{
    id : number,
    name : string,
    email : string
}

export async function getAllUsers() : Promise<QueryResult<Student>> {
    try {
        const connection = await pool.connect();

        const query = 'SELECT id, name, email FROM students';
        const result = await connection.query<Student>(query);
        
        connection.release();
        
        return result;

    } catch (error) {
        console.log(`Error executing query: ${error}`);
        
        throw error;
    }
}

export async function getByUserId(id : number) : Promise<QueryResult<Student>> {
    try {
        const connection = await pool.connect();

        const query = 'SELECT id, name, email FROM students WHERE id = $1';
        const result = await connection.query<Student>(query , [id]);
        
        connection.release();
        
        return result;

    } catch (error) {
        console.log(`Error executing query: ${error}`);
        
        throw error;
    }
}

export async function insertUser( name : string, email : string){
    try {
        const connection = await pool.connect();

        const query = `INSERT INTO students (name, email) values($1, $2)`;
        await connection.query(query , [ name, email]);
        
        connection.release();
        
        return "Data Inserted Successfully";

    } catch (error) {
        console.log(`Error while executing Query : ${error}`);
        throw error;
    }
}

export async function updateUser(id : number, email: string) {
    try {
        const connection = await pool.connect();

        const query = `UPDATE students
                        SET 
                        email = $2
                        WHERE   id = $1    
                    `;
        await connection.query(query , [id , email]);
        
        connection.release();
        
        return "Data Inserted Successfully"; 
    } catch (error) {
        
    }
}

export async function deleteUserById(id : number) {
    try {
        const connection = await pool.connect();

        const query = `DELETE FROM students
                        WHERE id = $1    
                    `;
                    
        await connection.query(query , [id]);
        return 'User deleted successfully';
    } catch (error) {
        console.log(`Error while executing query : ${error}`);
        throw error;
    }
}