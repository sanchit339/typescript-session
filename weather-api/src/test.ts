import { createDB, } from "../model/db/createDB";
import { getWeatherDetails } from "./weather-api/services/weather-service";


// getWeatherDetails("Mumbai").then((data) => {
//     console.log(data);
// }).catch((error) => {
//     console.log(`Error : ${error}`);
// })



createDB().then((data) => {
    console.log(data);
}).catch((err) =>{
    console.log(err);
})


// })
// const Wreck = require('@hapi/wreck');

// const example = async function () {

//     const { res, payload } = await Wreck.get('https://api.chucknorris.io/jokes/random');
//     console.log((payload));
// };

// try {
//     example();
// }
// catch (ex) {
//     console.error(ex);
// }