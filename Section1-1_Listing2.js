// =================================================================================================
//                                 Given Code
//                        Two errors were already there
//                  total = o instead of total = 0 (Runtime Error)
//        function calling, calculate Sum instead of calculateSUM (Syntax Error)
// =================================================================================================

// JavaScript : Calculate the sum of an array
// function calculateSum(arr) {
//     let total = o;
//     for (let num of arr) {
//         total += num;
//     }
//     return total;
// }
 
// let numbers = [1, 2, 3, 4, 5];
// let result = calculate Sum (numbers);
// console.log("Sum in JavaScript:", result);

// =================================================================================================
//                                   Corrected Code
//                               Existed errors removed
// =================================================================================================

// JavaScript : Calculate the sum of an array
// function calculateSum(arr) {
//     let total = 0;
//     for (let num of arr) {
//         total += num;
//     }
//     return total;
// }
 
// let numbers = [1, 2, 3, 4, 5];
// let result = calculateSum(numbers);
// console.log("Sum in JavaScript:", result);

// =================================================================================================
//                   Removed closing braces (}) of for loop after return statement
// =================================================================================================

// JavaScript : Calculate the sum of an array
function calculateSum(arr) {
    let total = 0;
    for (let num of arr) {
        total += num;
    return total;
}
 
let numbers = [1, 2, 3, 4, 5];
let result = calculateSum(numbers);
console.log("Sum in JavaScript:", result);
