var fs = require('fs')
//this are the non blocking codes 
// writefileSync are the blovking codes
fs.writeFile('data.txt', "Hello Content!", function(err){
    if(err) throw err;
    console.log("Saved!");
})

// The fs.writeFile() method replaces the specified file and content if it exists. If the file does not exist, a new file, containing the specified content, will be created: