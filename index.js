/**
 * Main entry point for Lab 2
 * @file 'index.js'
 * @author 'Shreya P'
*/

// Imports
import * as math from './math.js';
import * as strings from './strings.js';
import * as arrays from './arrays.js';

// Test the Math module
console.log('=== Testing Math Module ===');
console.log('Testing Math Functions');
console.log('add(5, 3) =', math.add(5, 3));         // expect 8
console.log('subtract(10, 4) =', math.subtract(10, 4)); // expect 6
console.log('multiply(3, 7) =', math.multiply(3, 7));   // expect 21
console.log('divide(20, 4) =', math.divide(20, 4));     // expect 5
console.log('power(2, 8) =', math.power(2, 8));         // expect 256
console.log('sqrt(16) =', math.sqrt(16));               // expect 4
console.log('factorial(5) =', math.factorial(5));       // expect 120

// Test the String module
console.log('\n=== Testing String Module ===');
console.log('reverse("hello") =', strings.reverse('hello'));          // expect 'olleh'
console.log('capitalize("javascript") =', strings.capitalize('javascript')); // expect 'Javascript'
console.log('countVowels("hello world") =', strings.countVowels('hello world')); // expect 3
console.log('isPalindrome("racecar") =', strings.isPalindrome('racecar')); // expect true
console.log('isPalindrome("hello") =', strings.isPalindrome('hello'));     // expect false

//Test the Arrays module
console.log('\n=== Testing Array Module ===');
const testArray = [1, 2, 3, 4, 5, 6];
const dupArray = [1, 2, 2, 3, 3, 4];
console.log('Test array:', testArray);
console.log('sum =', arrays.sum(testArray));
console.log('average =', arrays.average(testArray));
console.log('filterEven =', arrays.filterEven(testArray));
console.log('filterOdd =', arrays.filterOdd(testArray));
console.log('\nArray with duplicates:', dupArray);
console.log('removeDuplicates =', arrays.removeDuplicates(dupArray));
