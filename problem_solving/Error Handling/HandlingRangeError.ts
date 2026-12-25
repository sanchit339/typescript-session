/**
 * @Question : Write a JavaScript program that uses a try-catch block to catch and handle a 'RangeError' when accessing an array with an invalid index.
 * @param arr 
 * @param idx 
 */
function handleRangeError(arr : number[] , idx : number){
    try {
        const element = arr[idx];
        if(element === undefined){
            throw new Error("The Element is inaccessable doe to out of range!!!");
        }
        console.log('Accessed element:', element);
    } catch (error : any) {
        if(error instanceof RangeError){
            console.log(`Encountered a Range Error`);
        } else{
            console.log(`Error : ${error.message}`);
            
        }
    }
}

const nums = [1, 2, 3, 4, 5];
handleRangeError(nums, 1); // Valid index
handleRangeError(nums, 5); // Invalid index