
var Bluebird = require('bluebird');

function logCurrentTimeWithMilliseconds() : void {
    const now = new Date();
    const milliseconds = now.getMilliseconds();
    console.log(`Current time with milliseconds: ${now.toLocaleTimeString()}.${milliseconds}`);
} 

async function getMovieDetailsApi(){
    try{
        const response = await fetch('https://api.chucknorris.io/jokes/random')
        if(!response.ok){
            throw new Error(`Error : ${response.status}`);
        }
        const moive_detail = await response.json()
        return moive_detail;
    }catch(error){
        console.log(`error in APi ${error}`)
    }
}
    

async function getMovieDetails() {
    
    const arrayWithFiftyOnes: number[] = Array.from<number>({ length: 10 }).fill(1);
    var movie_array = await useBluebird(arrayWithFiftyOnes);
    console.log(movie_array);
    
}

async function useBluebird(arrayWithFiftyOnes : number[]) {
    var movie_array = await Bluebird.map(arrayWithFiftyOnes , (num : number) => {
        const moive = getMovieDetailsApi();
        return moive;
    }, {concurrency : 10})
    return movie_array;
}

getMovieDetails()