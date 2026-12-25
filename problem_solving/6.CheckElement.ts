/**
 * @Question : https://www.w3resource.com/javascript-exercises/javascript-basic-exercise-78.php
 */

function checkPresence(target : number, arr : number[]) : boolean {
    if(arr.indexOf(target) || arr.indexOf(target) === 0){
        return true;
    }
    return false;
}

const arr1 : number[] = [1 , 2,3 ];
console.log(checkPresence(1, arr1));
