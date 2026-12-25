const videoOne = new Promise((resolve , reject) => {
    resolve("Module 1 done")
})

const videoTwo = new Promise((resolve , reject) => {
    resolve("Module 2 Done")
})

const videoThree = new Promise((resolve , reject) =>{
    resolve("Module 3 Done")
})


Promise.all([
    videoOne,
    videoTwo,
    videoThree
]).then((messages) =>{
    console.log(messages);
})