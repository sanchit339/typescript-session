function handleJsonError(str : string){
    try {
        const json = JSON.parse(str);
        console.log(`Parsed Json : ${json}`);
    } catch (error : any) {
        if(error instanceof SyntaxError){
            console.log('SyntaxError:', error.message);
        } else {
            console.log(`Error : ${error.message}`);
        }
    }
}

handleJsonError('{"name" : "Sanchit" , "age" : 34}');
handleJsonError('{"name" : "Sanchit" , "age" : 34,}'); // error in json as added extra ','