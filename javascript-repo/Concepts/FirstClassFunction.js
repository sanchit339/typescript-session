// a() calling it here will give the type error that 
b(); // initially its undefined later when js hits the line 8 it gets its value
function a(){
    console.log("statement")
}

a();
var b = function(){
    console.log("Expression");
}

b();