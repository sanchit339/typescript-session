function compose(...functions){
    return function(){
        return functions.reduce((acc , fcn) => fcn(acc) , )
    }
}