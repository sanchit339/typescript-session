// Interfaces are similar to type aliases, except they only apply to 'object' types.

interface Reactangle{
    height: number,
    width: number
}

const rectangle : Reactangle = {
    height: 10,
    width:20
};

/**
 * @Duck_Typing : Duck-Typing is a method/rule used to check the type compatibility for more complex variable types.
 */

interface Person {
    name: string;
    age: number;
  }
  
  interface ReadonlyPerson {
    readonly name: string;
    readonly age: number;
  }
  
  let writablePerson: Person = {
    name: "Person McPersonface",
    age: 42,
  };
  
  // works
  let readonlyPerson: ReadonlyPerson = {name : "hwllo" , age : 32};
  
  console.log(readonlyPerson.age); // prints '42'
  writablePerson.age++;
  console.log(readonlyPerson.age); // prints '43'
  // ^? 

  /**
   * @implementation of Interface and the class
   */

  // Define an interface
interface Shape {
    calculateArea(): number;
}

// Implement the interface in a class
class Circle implements Shape {
    // Properties
    private radius: number;

    // Constructor
    constructor(radius: number) {
        this.radius = radius;
    }

    // Method to calculate the area of the circle
    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// Create an instance of the Circle class
const circle = new Circle(5);

// Calculate and display the area of the circle
console.log("Area of the circle:", circle.calculateArea());



/**
 * @Content Optional Prop
 */

interface PaintOptions {
    shape: Shape;
    xPos?: number;
    yPos?: number;
}
   

/**
 * @Allow Excess Properties 
 */

interface Student {
    name: string;
    age: number;
    [key: string]: any; // Index signature allowing any additional properties
}


let sanchit : Student = {
    name: "Sanchit",
    age : 21,
    address : "Kolhapur",
    college : "PCCOER"
}

console.log(sanchit);


/**
 * @Indexable_Types
 */

interface StringDictionary {
    [key: string]: string;
}

const Objects: StringDictionary = {
    red: "Rose",
    green: "Garden",
    blue: "Sky"
};

console.log(Objects["red"]); // Output: Rose
