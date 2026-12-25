//  try, catch, finally, and throw

function divide(a, b) {
    if (b === 0) {
        throw new Error('Infinte Error');
    }
    return a / b;
}

try {
    let result = divide(4, 2);
    console.log('Result:', result);
} catch (error) {
    console.error('Error:', error.message);
} finally {
    console.log('Division operation completed.');
}
