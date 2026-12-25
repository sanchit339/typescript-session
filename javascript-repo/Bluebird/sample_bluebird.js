// import * as Bluebird from "bluebird";
 // or 'es6-promise' if you prefer explicit import
var Bluebird = require('bluebird');

function logCurrentTimeWithMilliseconds() {
    const now = new Date();
    const milliseconds = now.getMilliseconds();
    console.log(`Current time with milliseconds: ${now.toLocaleTimeString()}.${milliseconds}`);
}

async function getMovieDetailsApi(n){
    const jokes_arr = []
    for(let i = 0 ; i < n ; ++i){
        try{
            const response = await fetch('https://api.chucknorris.io/jokes/random')
            if(!response.ok){
                throw new Error(`Error : ${response.status}`);
            }
            
            const moive_detail = await response.json()
            jokes_arr.push(moive_detail);
    
        }catch(error){
            console.log(`error in APi ${error}`)
        }
    }
    return jokes_arr;
}

const arrayWithFiftyOnes = Array.from({ length: 10 }).fill(1);
let resultArray  = [];
async function getResult() {
    // resultArray = await getApi(50);
    await useBluebird();
    // console.log(resultArray);
    console.log(movie_array);
}
getResult().catch((Err) => {
    console.log(Err);    
})

// interface movie {
//     categories : string[],
//     created_at : string,
//     icon_url : string,
//     id : string,
//     updated_at : string,
//     url : string,
//     value : string
// }
// console.log(resultArray);



var movie_array = [];
// using the promise map
async function useBluebird(){
    logCurrentTimeWithMilliseconds();
    movie_array = await Bluebird.map(arrayWithFiftyOnes , (num) => {
        const movie = getMovieDetailsApi(num);
        return movie;
    }, {concurrency : 10});
    logCurrentTimeWithMilliseconds();
}

// console.log(resultArray);
