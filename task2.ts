// find palindrome number from 1 to 100 using loop and condition.(condition with looping)

// Function to check whether a number is palindrome
function isPalindrome(no: number): boolean {

    // If number is negative, it cannot be palindrome
    if (no < 0) {   
        return false;
    }

    // Store original number to compare later
    let original: number = no;

    // Variable to store reversed number
    let rev: number = 0;

    // Loop until number becomes 0
    while (no !== 0) {

        // Get last digit of number
        const digit = no % 10;

        // Add digit to reversed number
        rev = rev * 10 + digit;

        // Remove last digit from original number
        no = Math.floor(no / 10);
    }

    // Check if original number equals reversed number
    return original == rev;
}

// Print heading message
console.log("Palindrome no's between 1 to 100 are:");

// Loop from 1 to 99
for (let i: number = 1; i < 100; i++) {

    // Check if number is palindrome
    if (isPalindrome(i))

        // Print palindrome number
        console.log(i);
}
