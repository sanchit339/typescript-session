"use strict"

import * as Hapi from '@hapi/hapi';
import routes from './crud-api/routes/crud-routes'
import {checkDB , checkTable} from '../model/connections/checkConnection'

const init = async() => {
    const server = Hapi.server({
        port : 3000,
        host: 'localhost'
    });

    checkDB();
    console.log(`Table Check : ${checkTable("students")} table is Present`);

    routes(server);
    
    await server.start();
    console.log(`Server is running on ${server.info.uri}`);
}

process.on('unhandledRejection', (err: any) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});

init();