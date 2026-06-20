// 1. Difference between two numbers

function calculateDifference(num1, num2) {
    return num1 - num2;
}

console.log("Difference:", calculateDifference(20, 5));


// 2. Check if number is odd

function isOdd(number) {
    return number % 2 !== 0;
}

console.log("Is Odd:", isOdd(7));


// 3. Find minimum number in array

function findMin(numbers) {
    return Math.min(...numbers);
}

console.log("Minimum Number:", findMin([10, 5, 20, 3, 15]));


// 4. Filter even numbers

function filterEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}

console.log("Even Numbers:", filterEvenNumbers([1, 2, 3, 4, 5, 6]));


// 5. Sort array in descending order

function sortArrayDescending(numbers) {
    return [...numbers].sort((a, b) => b - a);
}

console.log("Descending Order:", sortArrayDescending([10, 5, 20, 3, 15]));


// 6. Lowercase first letter

function lowercaseFirstLetter(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

console.log("Lowercase First Letter:", lowercaseFirstLetter("Hello"));


// 7. Find average

function findAverage(numbers) {

    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    return sum / numbers.length;
}

console.log("Average:", findAverage([10, 20, 30, 40, 50]));


// 8. Check leap year

function isLeapYear(year) {

    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    }

    return false;
}

console.log("Is Leap Year:", isLeapYear(2024));