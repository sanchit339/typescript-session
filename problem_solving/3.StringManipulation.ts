function to_Manipulate(str : string) : string {
    let len = str.length;
    if(str.length <= 1){
        return str;
    }
    var mid_String : string = str.substring(1, len- 1);

    return str.charAt(len - 1) + mid_String + str.charAt(0);
}

var givenString : string = "Swift";

console.log(to_Manipulate(givenString));
