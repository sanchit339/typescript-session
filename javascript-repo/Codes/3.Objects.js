/*
Content :
1. Object Creation
2. Add Properties
3. Accessing
4. Object Functions
5. Object Manipulation
6. Create a copy
7. Delete Keyword
8. Nested Objects
9. This Keyword in Objects
10. Json Stringfy Function in the Objects dont get stringfied
11. Creating a reusable Objects 
*/

// Create an Object
const person = {
    //Following is Known as JavaScript Object Literal
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue"
};

// Explicity adding Properties

// Create an Object
const citizen = {}; // else const citizen = new Object();

// Add Properties
citizen.firstName = "John";
citizen.lastName = "Doe";
citizen.age = 50;
citizen.eyeColor = "blue";


// Accessing
console.log(person["lastName"]);
console.log(person.lastName);

// Objects can have functions too
const American = {
    firstName: "John",
    lastName : "Doe",
    id       : 5566,
    fullName : function() {
      return this.firstName + " " + this.lastName;
    }
};


// Object Manipulation
//Create an Object
const Indian = {
    firstName:"John",
    lastName:"Doe",
    age:50, eyeColor:"blue"
}
  
// Create a copy
  const x = Indian;
  
//     Note
// Change Age in both
// 
  x.age = 10;

// Delete Keyword
delete person.age;

// Nested Objects

myObj = {
    name:"John",
    age:30,
    myCars: {
      car1:"Ford",
      car2:"BMW",
      car3:"Fiat"
    }
}

//  Accessing 
myObj["myCars"]["car2"];


// This Keyword in Objects
const Men = {
    firstName: "John",
    lastName: "Doe",
    id: 5566,
    fullName: function() {
      return this.firstName + " " + this.lastName;
    }
};

Men.fullName()

// We can add methods to the Onject

person.name = function () {
    return this.firstName + " " + this.lastName;
};

a = JSON.stringify(person)
console.log(a) // {"firstName":"John","lastName":"Doe","eyeColor":"blue"}


// Functions Dont get stringfied
b = JSON.stringify(Men)
console.log(b) // {"firstName":"John","lastName":"Doe","id":5566}



// Creating a reusable Objects 
function NewObjects(first, last, age, eye) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eyeColor = eye;
}

// Accessing
const myFather = new NewObjects("John", "Doe", 50, "blue");
const myMother = new NewObjects("Sally", "Rally", 48, "green");
const mySister = new NewObjects("Anna", "Rally", 18, "green");

const mySelf = new NewObjects("Johnny", "Rally", 22, "green");


// some Built in Constructors

new Object()   // A new Object object
new Array()    // A new Array object
new Map()      // A new Map object
new Set()      // A new Set object
new Date()     // A new Date object
new RegExp()   // A new RegExp object
new Function() // A new Function object

// Inbuilt Notatoin

/*

"";           // primitive string
0;            // primitive number
false;        // primitive boolean

{};           // object object
[];           // array object
/()/          // regexp object
function(){}; // function

*/