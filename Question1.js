const prompt = require('prompt-sync')();
let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));
let count = 0;

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

for (let x = L; x < R; x++) {
    if (x % K === 0) {
        let strX = x.toString();
        if (!strX.includes('0')) {
            let sumDigits = 0;
            for (let char of strX) {
                sumDigits += parseInt(char);
            }
            if (isPrime(sumDigits)) {
                count++;
            }
        }
    }
}
console.log(count);