/**
 * @Question : check weather the number is prime or not using recursion
 * @param n 
 * @param divisor 
 * @returns is Prime Number or not
 */

function check_prime(n : number , divisor : number = 2) : boolean {
    // base case
    if(n <= 2){
        return true;
    }

    // calculate
    if(n % divisor === 0){
        return false;
    }

    // handle condition
    if(divisor * divisor > n){
        return true; // its a prime
    }

    return check_prime(n , divisor + 1);
}

console.log(check_prime(89));
console.log(check_prime(66));
console.log(check_prime(1));
console.log(check_prime(0));