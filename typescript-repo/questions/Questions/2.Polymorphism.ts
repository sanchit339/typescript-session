class Shape{
    calculateArea() : number {
        return 0;
    }
}

class Circle extends Shape{
    private radius : number;

    constructor(radius : number){
        super(); // why super need to be called
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI* this.radius* this.radius;    
    }

}

let cir : Circle = new Circle(2);

let area = cir.calculateArea();
console.log(area);
