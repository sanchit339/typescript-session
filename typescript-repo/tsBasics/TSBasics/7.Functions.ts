/*
    Return type 
*/

function getTime(): number{
    return new Date().getTime();
}

console.log(getTime())

function printHello(): void{
    console.log("hello world")
}

function multiply(a : number , b : number) : number{
    return a * b;
}

function add(a: number, b: number, c?: number) {
    return a + b + (c || 0);
  }