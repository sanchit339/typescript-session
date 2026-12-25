/**
 * @Question : Write a JavaScript program to calculate the factorial of a number.
 */

function factorial(num : number) : number {
    if(num === 0){
        return 1;
    }

    return num * factorial(num - 1);
}

function gcd(a : number , b : number) : number {
    if(!b){
        return a;
    }

    return gcd(b , a % b);
}
console.log();

console.log(factorial(5));
