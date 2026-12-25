### Topics 
- What is async ?
- What is await ?
- How these work BTS? 
- Examples of using the async/await
- Error Handling
- Most asked Questions
- Async/Await vs Promise.then/catch 


#### `Async` Function return a Promise

- `Note` the `return value;` will be wrapped inside the Promise. `InCase We Return Value`
```js
async function getData(){
    return " Result string ";  // this is returning the Promise
} 
```

```js
async function getData(){
    return "Value of SomeKind";
}

const dataPromise = getData(); // promise stored in the dataPromise

dataPromise.then((data) => console.log(data));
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

- Async/Await are used to `handle` the promises.

>   Handling Promise `without` async/await
```js
const p = new Promise((resolve, reject) => {
    resolve("Promise Resolve Value");
});

function getData(){
    p.then((res) => console.log(res));
}

getData();
```

>   Handling Promise `with` async/await
```js
const p = new Promise((resolve, reject) => {
    resolve("Promise Resolve Value");
});

async function getData(){
    const data = await p; // like the .then method
    console.log(data);
}

getData();
```

Promises with `For Loop`

```js
const p = new Promise((resolve , reject) =>{
    setTimeout(() => {
        resolve("Promise Resolved Value!!!")
    } , 2000)
})

for(let i = 0 ; i < 5 ; i++){
    p.then((data) => {   // will be Resolved only once and the data is printed.
        console.log(data);
    })
}
```
- Fetch return the Response in the form of the redable stream, which then we convert into `Json` using the .json(). <- this aslo return a Promise.

- So we use `const data = await Response.json()`.

#### `Error Handling` : -
>   Using th e `try catch` block.
```js
// Secondary Method to handle the errors

async function handlePromise(){
    const data = fetch(API_URL);
    const jsonValue = await data.json();
    console.log(jsonValue);
}

handlePromise().catch((err) => {
    console.log(err);
})
```