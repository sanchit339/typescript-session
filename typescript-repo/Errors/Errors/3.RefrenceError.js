// Attempt to access an undeclared variable
function referenceErrorExample() {
    console.log(undefinedVariable);
}

try {
    referenceErrorExample();
} catch (error) {
    // Catch the ReferenceError and log it
    console.error("Reference error caught:", error.message);
}
