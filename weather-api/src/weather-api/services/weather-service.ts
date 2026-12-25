import { pool } from "../../../model/db/DBConnection";
import { QueryResult } from "pg";

const Wreck = require('@hapi/wreck')

export async function getWeatherDetails(city:string) {
    const api = `https://api.collectapi.com/weather/getWeather?data.lang=en&data.city=${city}`;
    const headers = {
        'authorization': 'apikey YOUR_API_KEY',
        'content-type': 'application/json'
    };
    try {
        const {req, payload} = await Wreck.get(api , {headers});
        const weather = JSON.parse(payload).result[0];
        const temp = weather.max;
        const connection = await pool.connect();

        const query = `
                        INSERT INTO report(city, temperature)
                        VALUES($1, $2);
                    `;
        const kuery = `ALTER TABLE report ADD CONSTRAINT unique_city UNIQUE (city);`
        await connection.query(query , [city , temp]);

        connection.release();

        return weather;
    } catch (error) {
        console.log(error);
    }
}

export async function getFromDBService(city:string) {
    try {
        const connection = await pool.connect();

        const query = `
                        SELECT city, temperature FROM report WHERE city = $1;
                    `;
        const data = await connection.query(query , [city]);
        connection.release();

        return data.rows[0];
    } catch (error) {
        console.log(error);
    }
}


export async function deleteFormDB(city:string) {
    try {
        const connection = await pool.connect();

        const query = `
                        DELETE FROM report WHERE city = $1;
                    `;
        const data = await connection.query(query , [city]);
        connection.release();

        return 'Record Deleted';
    } catch (error) {
        console.log(error);
    }
}

export async function updateTemp(city:string , temperature : number) {
    try {
        const connection = await pool.connect();
        const checkQuery = `SELECT city FROM report WHERE city = $1`;
        const { rows: existingCities } = await connection.query(checkQuery, [city]);

        if (existingCities.length === 0) {
            throw new Error(`City '${city}' not found in the report table`);
        }

        const updateQuery = `UPDATE report SET temperature = $1 WHERE city = $2`;
        const { rowCount } = await connection.query(updateQuery, [temperature, city]);

        if (rowCount === 0) {
            throw new Error(`No rows updated for city '${city}'`);
        }
        
        connection.release();

        return 'Record Updated';
    } catch (error) {
        console.log(error);
        throw error
    }
}

