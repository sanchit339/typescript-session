async function getApi(n){
    const jokes_arr = []
    for(let i = 0 ; i < n ; ++i){
        try{
            const response = await fetch('https://api.chucknorris.io/jokes/random')
            if(!response.ok){
                throw new Error(`Error : ${response.status}`);
            }
            
            const {id , value} = await response.json()
            jokes_arr.push({id , value});
    
        }catch(error){
            console.log(`error in APi ${error}`)
        }
    }
    return jokes_arr;
}

getApi(5).then((arr) => {
    console.log(arr);
})
