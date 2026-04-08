const prompt = require('prompt-sync')();
let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));
let current = N;

for (let i = 0; i < 3; i++) {
    if (current % 2 === 0) {
        current = Math.floor(current / 2) + seed;
    } else {
        current = (current * 3) - seed;
    }
}

let isRange = (current >= 100 && current <= 999);
let middleDigit = parseInt(current.toString()[1]);

if (isRange && middleDigit === seed) {
    console.log("YES, " + current);
} else {
    console.log("NO, " + current);
}