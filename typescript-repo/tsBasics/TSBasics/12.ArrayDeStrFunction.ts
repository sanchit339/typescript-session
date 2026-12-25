// Define an array with at least two elements, and the third element is an object
const arr = [1, 2, { pop: () => console.log("pop"), push: (...items: number[]) => items.forEach(item => array.push(item)), printLength: () => console.log("Array length:", array.length) }];

// Destructure the array with variable names 'a', 'b', and object properties 'pop', 'push', and 'printLength'
const [a, b, { pop, push, printLength }] = arr;

// Now you can use the variables 'a', 'b', 'pop', 'push', and 'printLength' as needed
console.log(a); // Output: 1
console.log(b); // Output: 2
pop(); // Output: pop
push(3, 4, 5); // Add numbers to the array
printLength(); // Output: Array length: 6

/**
 * @description passing destr values as return 
 */

function f() {
    return [1, 2];
}
  
const [a, b] = f();
console.log(a); // 1
console.log(b); // 2
  
/**
 * @description ignoring if required 
 */

[, ,] = f();


/**
 * @description Destring a url using the code
 */

function parseProtocol(url) {
    const parsedURL = /^(\w+):\/\/([^/]+)\/(.*)$/.exec(url);
    if (!parsedURL) {
      return false;
    }
    console.log(parsedURL);
    // ["https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    // "https", "developer.mozilla.org", "en-US/docs/Web/JavaScript"]
  
    const [, protocol, fullhost, fullpath] = parsedURL;
    return protocol;
  }
  
  console.log(
    parseProtocol("https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
  );
  // "https"
  