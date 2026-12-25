// Define an interface
interface Shape {
    calculateArea(): number;
}

// Define a base class
class ShapeBase {
    protected color: string;

    constructor(color: string) {
        this.color = color;
    }

    getColor(): string {
        return this.color;
    }
}

// Define a class that extends the base class and implements the interface
class Circle extends ShapeBase implements Shape {
    private radius: number;

    constructor(color: string, radius: number) {
        super(color);
        this.radius = radius;
    }
    
    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// Create an instance of the Circle class
const circle = new Circle("red", 5);

// Access methods from the base class
console.log("Color:", circle.getColor());

// Calculate and display the area of the circle
console.log("Area of the circle:", circle.calculateArea());


/**
 * @Extending_Interface
 */

interface BasicAddress {
    name?: string;
    street: string;
    city: string;
    country: string;
    postalCode: string;
  }
   
interface AddressWithUnit extends BasicAddress {
    unit: string; // as address with the unit had one extra content
}