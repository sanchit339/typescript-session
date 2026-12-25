/**
 * @Question : Generate reandom string of any given lenght
 * @param l = length 
 * @returns : generated string 
 */

function generate_random_str(l : number){
    var result = "";
    const ref_str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    for(let i = 0 ; i < l ; ++i){
        result += ref_str.charAt(Math.floor(Math.random() * ref_str.length)); 
    }

    return result;
}

console.log(generate_random_str(5));
