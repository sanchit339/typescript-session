/**
 * @Question : https://www.w3resource.com/javascript-exercises/javascript-basic-exercise-21.php
 */

function check(str : string) : string{
    if(str.substring(0  , 2) === 'Py'){
        return str;
    }
    return "Py" + str;
}

var str = "Sanchit";
console.log(check(str));
