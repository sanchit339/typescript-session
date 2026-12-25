setTimeout(function(){
    console.log("From : SetTimeout")
}, 5000) 

function x(y){
    console.log("From : X");
    y(); // y called here 
}

// X called here
x(function y(){
    console.log("From : Y")
})

// output

/**
 * @From : X
 * @From : Y
 * @From : SetTimeout
 */