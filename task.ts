// 1. Create a function that takes two numbers and returns their total sum.
function sum(a: number, b: number) {
    return (a + b); // return addition of a and b
}
console.log("Sum is: " + sum(25, 35)); // calling function


// 2. Define three variables and find their sum.
let num1: number = 10;
let num2: number = 20;
let num3: number = 30;
console.log("Sum is: " + (num1 + num2 + num3)); // adding three numbers


// 3. Add 150 and 250 and store in grandTotal.
let n1: number = 150;
let n2: number = 250;
let grandTotal = n1 + n2; // storing sum
console.log("Sum is: " + grandTotal);


// 4. Increase score from 80 to 90 using + operator.
let score: number = 80;
score += 10; // adding 10 to score
console.log("Score after increase is:"+score);


// 5. Add 99 and 1 and print result.
let a1: number = 99;
let a2: number = 1;
let sumResult: number = a1 + a2; // addition
console.log(`The sum of ${a1} and ${a2} is: ${sumResult}`);


// 6. Function to subtract 45 from 100.
function sub(n1: number, n2: number): number {
    let ans: number = n1 - n2; // subtraction
    return ans; // return result
}
console.log(`The subtraction of ${num2} from ${num1} is: ${sub(num1, num2)}`);


// 7. Subtract expense from wallet balance.
let walletBalance: number = 500;
let expense: number = 120;
let balance: number = walletBalance - expense; // remaining balance
console.log(`Wallet Balance: ${walletBalance}`);
console.log(`Expense: ${expense}`);
console.log(`Remaining Balance: ${balance}`);


// 8. Find difference between 2000 and 850.
let d1: number = 2000;
let d2: number = 850;
let diff:number=d1-d2
console.log(`The difference between ${d1} and ${d2} is: ${diff}`);//subtraction


// 9. Decrease stock by 5 using -= operator.
let stock: number = 20;
stock -= 5; // reduce stock by 5
console.log(`Stock after reducing 5 units is: ${stock}`);


// 10. Calculate how much more 150 is than 75.
const c1: number = 150;
const c2: number = 75;
const difference = c1 - c2; // subtract smaller from larger
console.log(`${c1} is ${difference} more than ${c2}`);


// 11. Function to multiply number by 10.
function multiplied(ans: number) {
    return ans * 10; // multiply by 10
}
let value:number=5
console.log(`When ${value} is multiplied by 10, the result is: ${multiplied(value)}`);


// 12. Calculate total price of 5 items costing $15 each.
let unitcost: number = 15;
let qty: number = 5;
const totalPrice: number = unitcost * qty; // multiplication
console.log(`Total price of ${qty} items at $${unitcost} each is: $${totalPrice}`);


// 13. Find product of 12 and 12.
const p1: number = 12;
const p2: number = 12;
const product: number = p1 * p2; // multiply both numbers
console.log(`The product of ${p1} and ${p2} is: ${product}`);


// 14. Calculate area of rectangle (length × width).
const len: number = 20;
const wid: number = 10;
const area: number = len * wid; // formula: length * width
console.log(`Area of rectangle ${len} and ${wid}: ${area}`);


// 15. Triple the value of 30.
const val: number = 30;
const triple: number = val * 3; // multiply by 3
console.log(`The triple of ${val} is: ${triple}`);


// 16. Divide 100 by 4.
const div1: number = 100;
const div2: number = 4;
const result1: number = div1 / div2; // division
console.log(`${div1} divided by ${div2} is: ${result1}`);


// 17. Split 50 chocolates among 5 friends.
const TotalChocolates: number = 50;
const TotalFriends: number = 5;
const SharedPerFriends: number = TotalChocolates / TotalFriends; // equal division
console.log(`Each Friend gets ${SharedPerFriends} Chocolates`);


// 18. Find half of 1500.
const total1: number = 1500;
const half: number = total1 / 2; // divide by 2
console.log(`${div1} divided by ${div2} is: ${result1}`);


// 19. Find quotient when 81 is divided by 9.
const q1: number = 81;
const q2: number = 9;
const result2: number = q1 / q2; // division
console.log(`The quotient of ${q1} divided by ${q2} is: ${result2}`);


// 20. Find remainder when 10 is divided by 3 using modulus.
const m1: number = 10;
const m2: number = 3;
const Modulus: number = m1 % m2; // remainder
console.log(`The remainder when ${m1} is divided by ${m2} is: ${Modulus}`);