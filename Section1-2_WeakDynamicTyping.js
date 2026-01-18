// JavaScript: Weak Dynamic Typing
function addValues(a, b) {
    // JavaScript implicitly converts the number 10 to string "10" and concatenates
    return a + b; 
}

let val1 = 10;
let val2 = "20";
let result = addValues(val1, val2);
console.log("JavaScript Result:", result);