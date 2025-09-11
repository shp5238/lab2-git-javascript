// Math utility function

function add(a, b){
    return a + b; 
}

function subtract(a,b){
    return a-b; 
}

function multiply(a,b){
    return a * b; 
}

function divide(a,b){
    if (b === 0){ //why is === being used? 
        throw new Error('Cannot divide by zero');
    }
    return a / b; 
}

// Test the functions with console.log
console.log('Testing Math Functions')
console.log('add(5, 3) =', add(5, 3)); // expect 8
console.log('subtract(10, 4) =', subtract(10, 4)); // expect 6
console.log('multiply(3, 7) =', multiply(3, 7)); // expect 21
console.log('divide(20, 4) =', divide(20, 4)); // expect 5
