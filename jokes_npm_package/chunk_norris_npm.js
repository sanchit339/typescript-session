async function getNJokes(n){
    const jokes_arr = []
    for(let i = 0 ; i < n ; ++i){
        try{
            const response = await fetch('https://api.chucknorris.io/jokes/random')
            if(!response.ok){
                throw new Error(`Error : ${response.status}`);
            }
            
            const joke = await response.json()
            jokes_arr.push(joke);
    
        }catch(error){
            console.log(`error in APi ${error}`)
        }
    }
    return jokes_arr;
}

module.exports = getNJokes;