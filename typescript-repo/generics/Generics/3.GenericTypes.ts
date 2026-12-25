type Pair<T, U> = {
    first: T;
    second: U;
};

// Usage
let pair: Pair<number, string> = { first: 1, second: "two" };
console.log(pair);