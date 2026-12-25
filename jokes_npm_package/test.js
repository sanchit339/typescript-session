const randomJokes = require('./chunk_norris_npm')

async function main(){
    const jokes = await randomJokes(5);
    console.log(jokes);
}

main();