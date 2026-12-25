Inside the Promise Object 
- Prototype : Promise
- PromiseState : "`pending`" / "`Fullfilled`" / "`rejected`"
- PromiseResult : undefined

> Eg: Using the `GITHUB_API`

```js
const GTHUB_API = "https://api.github.com/users/sanchit339"
const user = fetch(GTHUB_API);

console.log(user);  // initial log -> undefined

user.then(function(data) => { // passed the call back to handle the data after coming
    console.log(data);
})
```
-   `Note` : Promise Objects are Immutable.

- `Statement` : Promise Object is the place holder untill it gets the value.
- `MDN` : Representing the Eventual Completion or Failure of the asynchronous operation.

## Concept of the Promise Chaining

```javascript
//Original Function 
createOrder(cart, function(orderId){
    proceedToPayment(orderId , function(paymentInfo){
        showOrderSummery(paymentInfo, function(){
            updateWalletBalance();
        })
    })
})
```
- Add the `return` statement in the chaining to pass the output to the other function. Return the Promise
```javascript
// passing the call>>backs
createOrder(cart)
    .then(function(orderId){
        return proceedToPayment(orderId);
    })
    .then(function(paymentInfo){
        return showOrderSummery(paymentInfo);
    })
    .then(function(paymentInfo){
        updateWalletBalance(paymentInfo);
    })
```

```js
// creating a basic Promise
const p = new Promise((resolve, reject) => {
    resolve("Promise Resolve Value");
});

async function getData(){
    return p; // it will be passed as it is(promise) 
    // not again wrapped in the new promise.
}

const dataPromise = getData();

dataPromise.then((data) => {
    console.log(data);
})
```

### Handling Promises Traditionally and Using the Async await

```js
const p = new Promise((resolve , reject) =>{
    setTimeout(() => {
        resolve("Promise Resolved Value!!!")
    } , 2000)
})

function handlePromise(){
    p.then((res) => {  // as this is handled using the callback method of the .then method it will not wait to execute 
        console.log(res);
    })

    console.log("1st Print this");
    // followed by the `res`
}

handlePromise();
```

#### Using `async await`

```js
const p = new Promise((resolve , reject) =>{
    setTimeout(() => {
        resolve("Promise Resolved Value!!!")
    } , 2000)
})

async function handlePromise(){
    
    const data = await p; // the prog will wait for x seconds

    console.log("1st Print this"); // it will wait till the execution of the promise 
    console.log(data); // both log will be printed together.

    const val2 = await p; // this will be reolved all together

    console.log("1st Print this");
    console.log(val2);
}

handlePromise();
```
`CallStack`
- When the function see the await keyword in the code it suspends its exection form the callstack and moves out, letting other functions to execute.

-   After the Promise is Resolved then it starts its execution.

- After the resoultion the function will again come to the call stack. `From where it has left`.

> All the Promises start resolving to gether `ie :` They all start Resolving at the same time when the function is called. 