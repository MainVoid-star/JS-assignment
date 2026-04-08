JS-assignment
General RequirementsInput/Output:
The programs use the prompt-sync library for input and console.log() for output to facilitate a terminal-based execution environment.
No Hardcoding: All solutions are designed to calculate results dynamically based on the input provided, ensuring they pass various test cases.

Problem Summaries & Logic:

1. Digit Gatekeeper (Question1.js):
   Objective: Count integers x in the range [L, R) that are divisible by K, contain no zeros, and have a prime sum of digits.
   Approach: Iterates through the range and uses a helper function isPrime to validate the digit sum.
   Complexity: O((R-L)*D), where D is the number of digits. 
2. Roll-Seed Lock (Question2.js):
   Objective: Apply a specific transformation to an integer N three times using a "seed" value.
   Approach: Uses a loop to check if the current number is even or odd and applies the required formula. It then validates if the final result is a 3-digit number
   whose middle digit matches the seed.
   Complexity: O(1).
3. Mirror Corridor (Question3.js):
   Objective: Find the smallest non-negative integer X (up to 10,000) such that N+X is a palindrome and divisible by K.
   Approach: Uses a 'for' loop to test values of X sequentially, converting the sum to a string to check for palindromic symmetry.
   Complexity: O(10000*D).
4. Fare Calculator (Question4.js):
   Objective: Calculate a ride fare based on base price, distance, lateness, and a seed value.
   Approach: Applies surcharges for distances over 10 and lateness over 15 minutes. The final result is rounded up to the nearest multiple of 5 using Math.ceil().
   Complexity: O(1).
5. Skipping Numbers (Question5.js):
   Objective: Find the smallest positive integer m where the sum of all numbers from 1 to m (excluding those divisible by seed+2) is at least N.
   Approach: Employs a 'while' loop that accumulates the sum until the threshold N is reached.
   Complexity: O(m).
6. Contest Score Judge (Question6.js):
   Objective: Determine a student's PASS/FAIL status based on correct (a), partial (b), and wrong (c) answers.
   Approach: Calculates the score using the formula '3a+b-2c'. It applies a penalty for high submission volume (over 50) and floors negative scores at 0 before
   checking the 60-point passing threshold.
   Complexity: O(1).
