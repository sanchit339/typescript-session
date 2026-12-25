"use strict"

import routes from './weather-api/routes/weather-routes'
import { checkDB , checkTable } from '../model/connections/checkConnection';
import * as Glue from '@hapi/glue'; 
import * as Vision from '@hapi/vision';
import * as Inert from '@hapi/inert'
import * as HapiSwagger from 'hapi-swagger'

const init = async() => {

    const manifest : any = {
        server : {
            port : 3001,
            host : 'localhost'
        },
        register : {
            plugins : [
                {plugin : Inert},
                {plugin : Vision},
                {
                    plugin: HapiSwagger,
                    options: {
                        info: {
                            title: 'Test API Documentation',
                            version: 'v1',
                        },
                    }
                }
            ]
        }
    }
    
    const options = {
        relativeTo: __dirname
    };

    const server = await Glue.compose(manifest , options);

    checkDB();
    // checkTable('report');
    
    routes(server);

    await server.start();
    console.log(`Server is running on ${server.info.uri}`);
}

process.on('unhandledRejection' , (err : any) =>{
    console.error('Unhandled Rejection :', err);
    process.exit(1);
})

init();