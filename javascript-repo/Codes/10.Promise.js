let prom = new Promise((resolve , reject)  => {
    let a = 1 + 1
    if(a == 2){
        resolve("this is the right answer 🤌")
    }
    else{
        reject("Wrong calculation")
    }
})

prom.then((message) =>{
    console.log("result is  : " + message)
}).catch((error) => {
    console.log("There's this " + error);
})