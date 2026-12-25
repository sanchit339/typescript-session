Let's explore each concept of generics in TypeScript in detail, along with code examples for each:

### Generics in TypeScript

#### a. When to Use Generic Functions

You use generic functions when you want to create reusable functions that can work with different types without specifying the type explicitly. This is particularly useful when the function's logic does not depend on a specific type, but rather needs to work with a variety of types.

```typescript
// Example: Generic function to log and return the input value
function identity<T>(arg: T): T {
    console.log(arg);
    return arg;
}

// Usage
let output = identity<string>("Hello, generics!"); // Output: Hello, generics!
console.log(output); // Output: Hello, generics!
```

#### b. Generic Types

Generic types allow you to create reusable types that can work with different types of values. They are defined similarly to regular types but with a type parameter.

```typescript
// Example: Generic type for a pair of values
type Pair<T, U> = {
    first: T;
    second: U;
};

// Usage
let pair: Pair<number, string> = { first: 1, second: "two" };
console.log(pair); // Output: { first: 1, second: 'two' }
```

#### c. Generic Interface

You can also define generic interfaces in TypeScript, which allows you to create flexible and reusable interfaces that can work with various types.

```typescript
// Example: Generic interface for a repository
interface Repository<T> {
    getById(id: number): T | undefined;
    save(item: T): void;
}

// Usage
class UserRepository implements Repository<string> {
    getById(id: number): string | undefined {
        // Implementation...
        return "user";
    }
    save(item: string): void {
        // Implementation...
    }
}
```

#### d. Generic Classes

Generic classes allow classes to work with multiple types in a type-safe manner. The type parameter can be used to define properties, methods, and constructor parameters within the class.

```typescript
// Example: Generic class Stack
class Stack<T> {
    private items: T[] = [];

    push(item: T) {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }
}

// Usage
let stack = new Stack<number>();
stack.push(1);
stack.push(2);
console.log(stack.pop()); // Output: 2
```

#### e. Generic Constraints

Generic constraints allow you to specify that a type parameter must extend another type or satisfy certain conditions. This is useful when you need to access specific properties or methods on the type parameter.

```typescript
// Example: Generic function with constraint
interface Printable {
    print(): void;
}

function printName<T extends Printable>(obj: T) {
    obj.print();
}

// Usage
class Person implements Printable {
    print() {
        console.log("Person");
    }
}

printName(new Person()); // Output: Person
```

#### f. Using Type Parameters in Generic Constraint

You can use type parameters within the generic constraint to access properties or methods specific to those types.

```typescript
// Example: Using type parameters in generic constraint
function getProperty<T, K extends keyof T>(obj: T, key: K) {
    return obj[key];
}

// Usage
let obj = { a: 1, b: 2, c: 3 };
console.log(getProperty(obj, "a")); // Output: 1
console.log(getProperty(obj, "b")); // Output: 2
```

### Summary

Generics in TypeScript provide a powerful way to create reusable and type-safe components that can work with a variety of data types. They enhance code flexibility and maintain type safety at compile-time, allowing developers to write more generic and reusable code. Use generics when you need to write functions, types, interfaces, or classes that can work with multiple types without sacrificing type safety or clarity.