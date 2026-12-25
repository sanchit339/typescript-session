function upperCase(str : string){
    var arr : string[] = str.split(' ');
    var newArr : string[]= [];

    for(let i = 0 ; i < arr.length ; ++i){
        newArr.push(arr[i].charAt(0).toUpperCase()+arr[i].slice(1));
    }
    return newArr.join(' ');
}

console.log(upperCase("uppercase the first letter of the string"));
