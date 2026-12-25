const userLeft = true
const userWatching = false

// function watchTutorial(callback , errorCallback){
//     if(userLeft){
//         errorCallback({
//             name: "User Left",
//             message: ":("
//         })
//     }
//     else if(userWatching){
//         errorCallback({
//             name: 'user watching',
//             message: "Hello world"
//         })
//     }
//     else{
//         callback('thumbs up like')
//     }
// }

// watchTutorial((message) => {
//     console.log('success' + message)
// },(error) => {
//     console.log("Error Message" + error)
// })


// Solving this using the promise 

function watchTutorialPromise(){
    return new Promise((resolve , reject) => {
        if(userLeft){
            reject({
                name: "User Left",
                message: ":("
            })
        }
        else if(userWatching){
            reject({
                name: 'user watching',
                message: "Hello world"
            })
        }
        else{
            resolve('thumbs up like')
        }
    })  
}

watchTutorialPromise().then((message) => {
    console.log("Success : " + message);
}).catch((error) =>{
    console.log(error.name + error.message)
})