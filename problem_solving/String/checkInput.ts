let is_string = function(intput : any){
    if(Object.prototype.toString.call(intput) === '[object String]'){
        return true;
    } else {
        return false;
    }
}

console.log(is_string("w3Resource"));

