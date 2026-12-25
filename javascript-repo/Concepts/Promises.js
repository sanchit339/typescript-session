const cart = ["shoes" , "headPhones"];

// createOrder(cart, function(orderId){
//     proceedToPayment(orderId);
// })

// const promise = createOrder(cart); // suppose its an api which will return data after some time

// // initially promise is an emepty object {data : undefined} 
// // with a data field which is undefined
// // after getting the details we assign the values to it.

// promise.then(function(orderId){  // here we will attach a callbaack function
//     proceedToPayment(orderId);
// })

// // promise saved us from the call back hell

// // saved from the inversion of the code

// // got the controll on the function which previously owned by the createOrder


// createOrder(cart)
//     .then(function(orderId){
//         return proceedToPayment(orderId);
//     })
//     .then(function(paymentInfo){
//         return showOrderSummery(paymentInfo);
//     })
//     .then(function(paymentInfo){
//         updateWalletBalance(paymentInfo);
//     })


// Creating a Custum Promise

createOrderPromise(cart)
.then((orderId) => {
    console.log(orderId);
    return orderId;
})
.then((orderId) => {
    return proceedToPayment(orderId);
})
.catch((err) => {
    console.log(err.message);
}) // we can use catch here to collect the above errors
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err.message);
})
.then(() => {
    console.log("This will execute !");
})
function createOrderPromise(cart){
    const pr = new Promise((resolve , reject) => {
        if(!validCart(cart)){
            const err = new Error("cart is Not valid");
            reject(err);
        }
        const orderId = '12233';
        if(orderId){
            setTimeout(() => {
                resolve(orderId)
            } , 1000)
        }
    })
    return pr; // return the Promise;
}

function proceedToPayment(orderId){
    return new Promise((resolve , reject) => {
        resolve("Payment SuccessFull");
    })
}

function validCart(cart){
    return true;
}