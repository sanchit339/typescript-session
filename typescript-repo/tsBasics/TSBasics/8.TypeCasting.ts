let a: unknown = 'hello';
console.log((a as string).length);

// type casting is done using the as keyword

let b: unknown = 'hello';
console.log((<string>b).length); // here casting is done using the <> braces

// Object Type Casting

interface details { 
	first_name: string; 
	last_name: string; 
} 

let person_1 = <details>{}; 
person_1.first_name = "Sarah"; 
person_1.last_name = "jane"; 

console.log(person_1); 
