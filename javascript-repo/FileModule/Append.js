var fs = require('fs')

fs.appendFile('./data.txt',"Hello World!" , function(err){
    if(err) throw err;
    console.log("saved !");
})

// The fs.open() method takes a "flag" as the second argument, if the flag is "w" for "writing", the specified file is opened for writing. If the file does not exist, an empty file is created: