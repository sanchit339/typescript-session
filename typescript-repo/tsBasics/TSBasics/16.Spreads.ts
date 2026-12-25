/**
 * @author The spread (...) syntax
 * 
 * @description The spread (...) syntax allows an iterable, such as an array or string, to be expanded in places where zero or more arguments 
 */

/**
 * @example
 */

function sum(x, y, z) {
    return x + y + z;
  }
  
  const numbers : number[] = [1, 2, 3];
  
  console.log(sum(...numbers));
  // Expected output: 6


const array = [1, 2, 3];
const obj = { ...array }; // { 0: 1, 1: 2, 2: 3 }


/**
 * @feature Better way to concat 
 */

let arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

arr1 = [...arr1, ...arr2];
// arr1 is now [0, 1, 2, 3, 4, 5]

/**
 * @feature add all the array values to the front 
 */

const arr1 = [0, 1, 2];
const arr2 = [3, 4, 5];

//  Prepend all items from arr2 onto arr1
arr1.unshift.apply(arr1, arr2);
console.log(arr1); // [3, 4, 5, 0, 1, 2]

//we can use 
arr1 = [...arr2 , ...arr1]
