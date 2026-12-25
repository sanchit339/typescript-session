-   **JS is a `Synchronous` and single-threaded language**
    -   Function inside the other function is known as the Call back function
    
    -   Call back functions gives use the power of Asyncronous programming.

    -   `Asyncronous` in NodeJs Means that the `JS` Dosent wait for that function. `It will be later Executed`.
    
    >   Eg : Take an Example of the `setTimeOut` function as it takes the callback function it provides the asyncronous.
    ```javascript
        setTimeout(function(){
            console.log("From : SetTimeout")
        }, 5000) 

        function x(y){
            console.log("From : X");
            y();
        }

        x(function y(){
            console.log("From : Y")
        })

        // x -> y -> setTimeout
    ```
    
    ```javascript
        function x(){

        }
        x(function y(){

        })

        // so , y is the call back function
    ```
-  **Blocking the main thread** 
    - As Javascript has only one call stack ` Execution stack ` if any function is taking more time for exection then it's known as `Blocking the main Thread` , *_We Should never block it_*


- **Power of Callbacks**
  - Enabling asynchronous programming capabilities
- **Closures Demo**
    - We use the closure so the we dont have to use the global variables.
    >   Lets a basic JS function
    ```js
        let count = 0
        function counter(){
            ++count;
            console.log(count)
        }
    ```

    >   The `count` variable can be encapsulated within a closure:
    ```js
    // The counter function utilizes a closure to access the count variable
    // defined within the callCounter function's scope.
    function callCounter(){
        let count = 0
        function counter(){
            ++count;
            console.log(count)
        }
        counter()
    }
    ```

    >      Closures consume additional memory space, so they should be used judiciously, especially in backend development where resource efficiency is crucial.


# Advance 
-   Callback Hell
-   Inversion of Control

>   Eg : E-Commerse Website which has to do things one after the Other .

- Like this 
    - CreateOrder( )
        - processToPayment( )
            - showOrderSummary( )
                - updateWallet( )

>   As seen above we have to do this things one after the other.

>   Its Known as the callback hell

```js
    api.createOrder(cart , function(){
        api.proceedToPayment() // <- callback function passed
        //may lead to inversion of controll in case of misbehave of th outer function 
    })
```