Both the modules and the namespaces are used to handle the large code bases by spliting code.

Modules : 
1. Import and Export functions.
2. Due to this multiple request to the backend for the files.
3. to avoid this we use the webpack for bundling it into a single file.

Namespace :
1. Write all the splited code into a splited under the namespace.
2. then import export from and in the code.
3. Importeed using the ```///<refrence> tag ```

also in the both we have to configure the setting files

Notes :

    It is also worth noting that, for Node.js applications, modules are the default and we recommended modules over namespaces in modern code.


For the Import Export :
    Export Default will export the main only Funtion
    import it like ``` import name from path```

Require : 
```typescript
    // usingRequire.ts
    const fs = require('fs');
    console.log(fs.readFileSync('file.txt', 'utf8'));

```