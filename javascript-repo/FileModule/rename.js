const fs = require('fs')

fs.rename('data.txt' , 'database.txt' , function(err){
    if(err) throw err;
    console.log('file reanmed!');
})