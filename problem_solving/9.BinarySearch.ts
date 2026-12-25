/**
 * @Question : Implementing the Binary Search
 */

function binarySearch(arr : number[] , target : number) : number{
    let low : number = 0 ;
    let high : number = arr.length - 1;

    while(low <= high){
        const mid = Math.floor((low + high) / 2);

        if(arr[mid] == target){
            return mid;
        } else if(arr[mid] < target){
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1; // element not found
}
// Example usage:
const sortedArray = [1, 2, 3, 5, 6, 7, 10, 11, 14, 15, 17, 19, 20, 22, 23];
const targetElement = 6;
const resultIndex = binarySearch(sortedArray, targetElement);

console.log(resultIndex);
