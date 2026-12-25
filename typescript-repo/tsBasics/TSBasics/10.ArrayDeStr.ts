// let x , y , rest;

// [x , y] = [1 , 2]

// console.log(a);
// console.log(b);

// [a , b , ...rest] = [ 1, 2 ,3 , 4, 5 , 6]
// console.log(rest);
// // 3 , 4 , 5 , 6

// let array : number[] = [1 , 2, 3, 4 , 5]
// // Destructuring array with variable names 'a' and 'b'
// const [a, b] = array;

// // Destructuring array with skipping second element
// const [a, , b] = array;

// // Destructuring array with default value for 'a'
// const [a = aDefault, b] = array;

// // Destructuring array with rest operator
// const [a, b, ...rest] = array;

// // Destructuring array with skipping second element and rest operator
// const [a, , b, ...rest] = array;

// // Destructuring array with rest operator for object destructuring
// const [a, b, ...{ pop, push }] = array;

// // Destructuring array with nested array destructuring
// const [a, b, ...[c, d]] = array;

// // Destructuring object with variable names 'a' and 'b'
// const { a, b } = obj;

// // Destructuring object with renaming 'a' to 'a1' and 'b' to 'b1'
// const { a: a1, b: b1 } = obj;

// // Destructuring object with default value for 'a' and 'b'
// const { a: a1 = aDefault, b = bDefault } = obj;

// // Destructuring object with rest operator
// const { a, b, ...rest } = obj;

// // Destructuring object with renaming and rest operator
// const { a: a1, b: b1, ...rest } = obj;

// // Destructuring object with computed property name
// const { [key]: a } = obj;

// // Assigning variables with different names after declaration
// let a, b, a1, b1, c, d, rest, pop, push;
// [a, b] = array;
// [a, , b] = array;
// [a = aDefault, b] = array;
// [a, b, ...rest] = array;
// [a, , b, ...rest] = array;
// [a, b, ...{ pop, push }] = array;
// [a, b, ...[c, d]] = array;

// // Assigning variables with different names after declaration using object destructuring
// ({ a, b } = obj); // parentheses are required
// ({ a: a1, b: b1 } = obj);
// ({ a: a1 = aDefault, b = bDefault } = obj


// const [a, b, ...[c, d, ...[e, f]]] = [1, 2, 3, 4, 5, 6];
// console.log(a, b, c, d, e, f); // 1 2 3 4 5 6
