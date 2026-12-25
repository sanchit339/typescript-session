import * as Promise from "bluebird";

// will be using the bluebird .map method

const promise_array = [];

// normal resolving using the allsettle / all

Promise.all(promise_array).then(() => {
    console.log('done');
})

// using the promise map
Promise.map()