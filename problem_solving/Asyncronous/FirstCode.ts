//Write a Typescript function that takes a callback and invokes it after a delay of 2 second.

function callback(){
    console.log("Hello from callback");
}

function helloToCallBAck(callback : any){
    setTimeout(callback , 2000);
}

helloToCallBAck(callback);