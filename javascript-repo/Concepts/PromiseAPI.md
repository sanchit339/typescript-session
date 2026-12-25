- Promise API
    - promise.all( )
    - promise.allSettled( )
    - promise.race( )
    - promise.any( )
- Settled Promise
    - 2 states.
    - Resolve / Reject ( success / fail)

- Promise.all( `iterable`) -> Return array of values [ v1, v2 , v3 ];
>   Just like passing the array of Promises

`Note` : if any one the promise `fails` then it will throw the error any stop the execution. 

- Promise . allSettled( );
    - If any error in any of the promie.
    - [ v1 , error , v2 , ...] it will complete its execution.

- Promise . race( );
    - The Promise which is resolved / rejected faster gets returned. and overall stops the exection.

- Promise . any( );
    - waits for the first success to resolve.
    - if all fails then returns the arregate error, error array of all the promises.
    - `Aggregate Error` All Promises were rejected.
    - Seeking the first success.