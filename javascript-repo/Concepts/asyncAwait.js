const p = new Promise((resolve , reject) =>{
    setTimeout(() => {
        resolve("Promise Resolved Value!!!")
    } , 2000)
})

for(let i = 0 ; i < 5 ; i++){
    p.then((data) => {
        console.log(data);
    })
}