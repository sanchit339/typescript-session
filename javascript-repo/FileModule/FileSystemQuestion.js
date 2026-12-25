var fs = require('fs')
console.log("Program started");

const interval = setInterval(()=>{
    console.log("Waiting to Print...");
}, 1000)

setTimeout(() =>{
    console.log("Printing output");
    read();
    clearInterval(interval);
},5000)

function read(){
    fs.readFile('database.txt' ,'utf8', function(err, data){
        if(err) throw err;
        console.log(data);
        console.log('Program Ended');
    })
}
