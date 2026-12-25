/**
 * @description : basic class defination
 */

class Point {
    x = 0;
    y = 0;
}
   
  const pt = new Point();
  // Prints 0, 0
  console.log(`${pt.x}, ${pt.y}`);


/**
 * @constructor defination
 * @note A class cannot have more than @one constructor method.
 */

class Greeter{
    readonly name: string = "world"; // can  only changed form the constructor

    constructor(othername ? : string){
        if(othername !== undefined){
            this.name = othername;
        }
    }

    // err(){
    //     this.name = "hello"; // it cannot be accessed
    // }
}


const g = new Greeter();
// g.name = "sanchit"; // also cannot be changes from here


class congrats extends Greeter{
    time : number = 0;
    constructor(greet : string , time : number){
        super(greet);
        this.time = time; 
        // this.name = "JNL"
    }

    message(){
        console.log(`${this.time} and ${this.name}`)
    }
}

const congratulations = new congrats("happy" , 20);
congratulations.message()