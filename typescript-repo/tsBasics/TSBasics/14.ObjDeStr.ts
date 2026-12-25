// const obj = { a: 1, b: 2 };
// const { a, b } = obj;
// // is equivalent to:
// // const a = obj.a;
// // const b = obj.b;


// // in tht follwoing code we got 2 variables

// const obj = { a: 1, b: { c: 2 } };
// const {
//   a,
//   b: { c: d },
// } = obj;
// // Two variables are bound: `a` and `d`


// const numbers = [];
// const obj = { a: 1, b: 2 };
// ({ a: numbers[0], b: numbers[1] } = obj);

// // The properties `a` and `b` are assigned to properties of `numbers`

// console.log(numbers);

/**
 * @argument we cannot give Default value to the null type while destructuring
 */
const [a = 1] = []; // a is 1
const { b = 2 } = { b: undefined }; // b is 2
const { c = 2 } = { c: null }; // c is null

console.log(a);
console.log(b);
console.log(c);

/**
 * @example if data is not present in the object its "Undefined"
 */

const foo = ["one", "two"];

const [red, yellow, green, blue] = foo;
console.log(red); // "one"
console.log(yellow); // "two"
console.log(green); // undefined
console.log(blue); // undefined

const user = {
    id: 42,
    isVerified: true,
  };
  
  const { id, isVerified } = user;
  
  console.log(id); // 42
  console.log(isVerified); // true
  

/**
 * @description assigning new variable names
 */

const o = { p: 42, q: true };
const { p: foo, q: bar } = o;

console.log(foo); // 42
console.log(bar); // true

/**
 * @description we can use the properties which are passed before
 */

const user = {
    id: 42,
    displayName: "jdoe",
    fullName: {
      firstName: "Jane",
      lastName: "Doe",
    },
  };

  
function getUserId({id}){ // suggestes to access the id of the object to be passed
    return id;
}

// allising
function userDisplayName({ displayName: dname }) {
    return dname;
  }
  
  console.log(userDisplayName(user)); // "jdoe"
  
getUserId(user)


/**
 * @description Destructuring a nested Object
 */

const metadata = {
    title: "Scratchpad",
    translations: [
      {
        locale: "de",
        localizationTags: [],
        lastEdit: "2014-04-14T08:43:37",
        url: "/de/docs/Tools/Scratchpad",
        title: "JavaScript-Umgebung",
      },
    ],
    url: "/en-US/docs/Tools/Scratchpad",
  };
  
  const {
    title: englishTitle, // rename
    translations: [
      {
        title: localeTitle, // rename
      },
    ],
  } = metadata;
  
  console.log(englishTitle); // "Scratchpad"
  console.log(localeTitle); // "JavaScript-Umgebung"


/**
 * @description Destructuring for the array loopable
 */


const people = [
    {
      name: "Mike Smith",
      family: {
        mother: "Jane Smith",
        father: "Harry Smith",
        sister: "Samantha Smith",
      },
      age: 35,
    },
    {
      name: "Tom Jones",
      family: {
        mother: "Norah Jones",
        father: "Richard Jones",
        brother: "Howard Jones",
      },
      age: 25,
    },
  ];

  // for -> array access , const -> object access (element access)
  for(const{name : n , family :{father : f}} of people){
    console.log(`name ${n} , father ${f}`)
  }