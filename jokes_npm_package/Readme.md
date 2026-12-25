# Chunk Norris NPM package

### Install using the NPM 
```sh
    npm i chunk_norris_npm
```


### Demo Code on Usage
```javascript

const getNJokes = require('chunk_norris_npm');

async function main() {
    try {
        const numJokes = 5; // Number of jokes you want to fetch
        const jokes = await getNJokes(numJokes);
        console.log(jokes);
    } catch (error) {
        console.error('Error fetching jokes:', error);
    }
}

main();

```