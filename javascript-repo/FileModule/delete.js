var fs = require('fs')

fs.unlink('temp.txt', function(err){
    if(err) throw err;
    console.log('File Deleted!');
})

//To delete a file with the File System module,  use the fs.unlink() method.

// The fs.unlink() method deletes the specified file: