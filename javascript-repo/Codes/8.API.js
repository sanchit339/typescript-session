async function getApi(){
    try{
        const response = await fetch('https://api.chucknorris.io/jokes/random')
        if(!response.ok){
            throw new Error(`Error : ${response.status}`);
        }
        
        const jokes = await response.json()
        console.log(jokes)

    }catch(error){
        console.log(`error in APi ${error}`)
    }
}

getApi()

// get number of jokes using promises and async and await