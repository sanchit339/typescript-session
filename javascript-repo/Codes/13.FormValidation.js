// suppose we get the data to the backend as json doc
function validDoc(){
    let data = document.forms["name"]["fname"].value;
    if(data == ""){
        alert("Fname cannot be Empty")
        return false
    }
}

// Other Operations can be 
/*
    1. Required
    2. minLength MaxLength
    3. Type
    4. Pattern | like RegEx
*/