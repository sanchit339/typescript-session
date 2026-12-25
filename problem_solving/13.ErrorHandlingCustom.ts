/**
 * @Question : Write a JavaScript function that takes a number as a parameter and throws a custom 'Error' if the number is not an integer.
 * @param num 
 */

function checkInteger(num : number){
    if(!Number.isInteger(num)){
        throw new Error("This is not the integer!!!")
    }
    return ("Is Interger");
}

try {
    console.log(checkInteger(1));
    console.log(checkInteger(2.12));
} catch (error : any) {
    console.log(`Error : ${error.message}`);
}