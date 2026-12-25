// Content 
/*
    1. Single Line 
    2. Multiline String
    3. Slicing
    4. Trim
    5. Replace | ReplaceAll
    6. String split()
    7. Variable Substitution
    = assig , == check obj equality , === check type also
*/

// Note
/*
    Do not create Strings objects.

    The new keyword complicates the code and slows down execution speed.

    String objects can produce unexpected results:
*/

let text =
`The quick
brown fox
jumps over
the lazy dog`;

// multiple qoutes
let data = `He's often called "Johnny"`; 

let a = data.length

// Using String as Object
let x = new String("John")


// Slicing

let str = "Apple, Banana, Kiwi";
let part = str.slice(7);
console.log(part)

// The difference is that start and end values less than 0 are treated as 0 in substring().

let subPart = str.substring(7)
console.log(subPart)

// Trinm
// .trim() will remove the extra white space

// Replace | ReplaceALl
let dat = "Please visit Microsoft and Microsoft!";
let newText = dat.replace("Microsoft", "W3Schools"); // by adding `/g` it will replace all the occurance in the string 


// String split()
// Note
// If the separator is omitted, the returned array will contain the whole string in index [0].

// If the separator is "", the returned array will be an array of single characters:

// Variable Substitution

let firstName = "John";
let lastName = "Doe";

let subs = `Welcome ${firstName}, ${lastName}!`;
