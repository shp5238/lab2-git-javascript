/**
 * Math utlities for learning purposes
 * @file 'math.js'
 * @author 'Shreya Pasupuleti'
*/

/**                     
 * Add two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
*/
function add(a, b){
    if((typeof a!== "number") || (typeof b !== "number")){
        throw new Error("Add numbers only");
    }
    return a + b; 
}

/**
 * Subtract two numbers            
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
*/ 
function subtract(a,b){
    if((typeof a!== "number") || (typeof b !== "number")){
        throw new Error("Add numbers only");
    }
    return a-b; 
}

/**
 * Multiply two numbers            
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
*/ 
function multiply(a,b){
    return a * b; 
}

/**
 * Divide two numbers            
 * @param {number} a - Dividend
 * @param {number} b - Divisor
 * @returns {number} Quotient of a and b
 * @throws {Error} If b is zero
*/ 
function divide(a,b){
    if (b === 0){ //why is === being used? 
        throw new Error('Cannot divide by zero');
    }
    return a / b; 
}

//-- More math operations --//

/**
 * Calculate power
 * @param {number} base - Base
 * @param {number} exponent - Exponent
 * @returns {number} Base raised to exponent
*/
function power(base, exponent){
    return Math.pow(base, exponent);
}

/**
 * Calculate square root
 * @param {number} n - Number to find sqrt of 
 * @returns {number} Square root
 * @throws {Error} If n is negative
*/
function sqrt(n){
    if (n<0){
        throw new Error('Cannot calculate square root of negative number');
    }
    return Math.sqrt(n);
}

/**
 * Calculate factorial
 * @param {number} n - number to calculate factorial of
 * @returns {number} Factorial of n
 * @throws {Error} If n is negative
*/
function factorial(n){
    if (n< 0){
        throw new Error('Factorial not define for negative numbers');
    }
    if (n === 0 || n === 1){
        return 1; 
    }
    
    let result = 1; 
    for (let i = 2; i<=n; i++){
        result *= i; 
    }
    return result; 
}


/*
// Test the functions with console.log
console.log('Part 1: ')
console.log('Testing Math Functions')
console.log('add(5, 3) =', add(5, 3)); // expect 8
console.log('subtract(10, 4) =', subtract(10, 4)); // expect 6
console.log('multiply(3, 7) =', multiply(3, 7)); // expect 21
console.log('divide(20, 4) =', divide(20, 4)); // expect 5

console.log('\nPart 2: ')
console.log('power(2, 8) =', power(2, 8)); // expect 256
console.log('sqrt(16) =', sqrt(16)); // expect 4
console.log('factorial(5) =', factorial(5)); // expect 120
*/


export { add, subtract, multiply, divide, power, sqrt, factorial };
