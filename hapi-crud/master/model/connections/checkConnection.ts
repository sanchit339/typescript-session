import {pool} from '../db/DBConnection';
export async function checkDB() {
    try {
        let connection = await pool.connect();
        console.log(connection);
        
        if(connection){
            console.log(`DB Connected`);
        }
        await connection.release();
    } catch (error) {
        console.log(`Error : ${error}`);
        throw error;
    }
}

export async function checkTable(tabelName : string) {
    try {
        let connect = await pool.connect();
        
        const query = `SELECT table_name
                        FROM information_schema.tables
                        WHERE table_schema = 'public'
                        ORDER BY table_name;
                    `;
        const result = await connect.query(query);
        await connect.release();
        const requiredResp = result.rows[0].table_name;
        return requiredResp;
        
    } catch (error) {
        console.log(`Error : ${error}`);
        throw error;
    }
}