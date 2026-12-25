// typeof(Array) is "Object" 
// to recogize the object array 

// Content
/*
    1. Join
    2. Concat
    3. Search .includes(""); 
*/

const cars = ["Saab", "Volvo", "BMW"];

let str = cars.toString()

// console.log(str)

const person = ["John", "Doe", 46];

console.log(typeof(cars))

cars.push("Bike : )")
console.log(cars)

console.log(cars.join('*'))

// let popCars = cars.pop()
for(let i = 0 ; i < cars.length ; i++){
    cars.pop()
    console.log(cars)
}
// console.log(popCars)

// a.concat(b,c,...)
// arr.flat() flats out the subarray

// arr.includes("Ele"); // is true