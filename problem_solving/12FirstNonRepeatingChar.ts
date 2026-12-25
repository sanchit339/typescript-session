interface charMapInterface{
    [key : string] : number
}

function firstNonRepeatingChar(str : string){
    var charMap : charMapInterface  = {};

    for(let i = 0 ; i < str.length ; ++i){
        let char : string = str[i];
        if(char === ' ') continue;
        charMap[char] = (charMap[char] || 0) + 1; // start with zero + 1
    }

    // got the complete map 
    for(let i = 0 ; i < str.length ; ++i){
        if(charMap[str[i]] === 1){
            return str[i];
        }
    }

    return null;
}


console.log(firstNonRepeatingChar("Hello Hero"));
