- **Anonymous Function**
    - Function without a name is known as Anonymous function
    - used when the functions are used as values.
    - used in the `Function Expression`

    ```js
    function(){
        // error (as per ecma script the function must have a name)   
    }
    ```

- **Function Statement** `AKA` **Function Declaration**
    ```js
    function a(){
        console.log("statement")
    }
    ```

- **Function Expression**
    ```js
    var b = function(){
        log("Expression");
    }
    // should be called as
    b();
    ```
    >   Difference between this is `Hoisting` as `b` can be called 
    lines above the actual function.

- **Named Expression**
    ```js
    var b = function doThis(){
        // code
    }
    // Note : u cannot call doThis()  <- this will throw error `Refrence error`
    ```

- **Parameters and Arguments**
    ```js
    function doSomething(param1 , param2){
        console.log()
    }
    ```
- **FirstClass Functions / Citizens** 
    - As the function can be used in various way and functions can be passed as `Agruments` , can `return` a function so its known as the firstClassFunction.

    ```js
    var b = function(param1){
        log("Expression");
        console.log(param1); // will print the function itself
    }

    function xyz(){

    }

    b(xyz);
    ```