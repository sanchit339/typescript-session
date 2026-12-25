function getProperty<T, K extends keyof T>(obj: T, key: K) {
    return obj[key];
}

// Usage
let obj = { a: 1, b: 2, c: 3 };
console.log(getProperty(obj, "a")); // Output: 1
console.log(getProperty(obj, "b")); // Output: 2