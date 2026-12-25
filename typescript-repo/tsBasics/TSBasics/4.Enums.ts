/*
    An enum is a special "class" that represents a group of constants (unchangeable variables).
    Enums come in two flavors string and numeric.
*/

// enum CardinalDirections {
//     North,
//     East,
//     South,
//     West
// }
// let currentDirection = CardinalDirections.North;

// console.log(currentDirection)

// currentDirection = "north"  // as by default it store number [0 , 1]


// Auto increment 
// why so
enum CardinalDirections {
    North = 10,
    East =10,
    South,
    West
  }
  // logs 1
  console.log(CardinalDirections.North);
  // logs 4
  console.log(CardinalDirections.West);

 console.log(CardinalDirections.North);

/**
 * Technically, you can mix and match string and numeric enum values, but it is recommended not to do so.
 */
// enum CardinalDirections {
//     North = 'North',
//     East  = 1,
//     South,
//     West,
//   };
//   // logs "North"
//   console.log(CardinalDirections.North);
//   // logs "West"
//   console.log(CardinalDirections.West);

//   // type alises
// type CarYear = number
// type CarType = string
// type CarModel = string
// type Car = {
//   year: CarYear,
//   type: CarType,
//   model: CarModel
// }

// const carYear: CarYear = 2001
// const carType: CarType = "Toyota"
// const carModel: CarModel = "Corolla"
// const car: Car = {
//   year: carYear,
//   type: carType,
//   model: carModel
// };