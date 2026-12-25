// 'use strict';

// // import * as Hapi from '@hapi/hapi';
// // import routes from './weather-api/routes/weather-routes';
// // import { checkDB, checkTable } from '../model/connections/checkConnection';

// // import * as Vision from '@hapi/vision';
// // import * as Inert from '@hapi/inert';
// // import * as HapiSwagger from 'hapi-swagger';
// // import * as Glue from '@hapi/glue'; // Import Glue

// const init = async () => {
//     const manifest = {
//         server: {
//             port: 3001,
//             host: 'localhost'
//         },
//         register: {
//             plugins: [
//                 { plugin: Inert },
//                 { plugin: Vision },
//                 {
//                     plugin: HapiSwagger,
//                     options: {
//                         info: {
//                             title: 'Test API Documentation',
//                             version: 'v1',
//                         },
//                     },
//                 },
//             ],
//         },
//     };

//     try {
//         const server = await Glue.compose(manifest, { relativeTo: __dirname });

//         server.ext('onPreStart', async () => {
//             await checkDB();
//             await checkTable('report');
//         });

//         server.ext('onPostStart', () => {
//             console.log(`Server is running on ${server.info.uri}`);
//         });

//         routes(server);

//         await server.start();
//     } catch (err) {
//         console.error('Failed to initialize server:', err);
//         process.exit(1);
//     }
// };

// process.on('unhandledRejection', (err) => {
//     console.error('Unhandled Rejection:', err);
//     process.exit(1);
// });

// init();
