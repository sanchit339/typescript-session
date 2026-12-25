const names: string[] = [];
names.push("Dylan");
// array of type string

const people : readonly string[] = ["Dylan"];
// people.push("Jack"); // this will throw the error will show the error

const num = [1 , 2 , 3]
num.push(4) // possible
// num.push("2") // as the const has been assigned

/*
A tuple is a typed array with a pre-defined length and types for each index.

Tuples are great because they allow each element in the array to be a known type of value.

To define a tuple, specify the type of each element in the array:

ExampleGet your own TypeScript Server
*/

// define our tuple
let ourTuple: [number, boolean, string];

ourTuple = [4 , false , "Hello World"]
console.log(ourTuple)

// Named Tuples 
const graph: [x: number, y: number] = [55.2, 41.3]; // provide the context to the values

// Destructuring Tuples
const Tree: [number, number] = [55.2, 41.3];
// const [x, y] = Tree;
// console.log(graph[x]);

