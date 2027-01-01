//String Manipulation Functions:

//Reverse a String:
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("Hello")); 

//Count Characters:
function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("Hello"));

//Count Characters:
function capitalizeWords(sentence) {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}

//Array Functions:

//Find Maximum and Minimum:
console.log(capitalizeWords("hello world javascript"));
function findMaximum(numbers) {
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}
function findMinimum(numbers) {
    let min = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }
    return min;
}
let numbers = [10, 5, 25, 3, 15];
console.log(findMaximum(numbers));
console.log(findMinimum(numbers));

//Sum of Array:
function sumArray(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }

    return sum;
}
console.log(sumArray([1, 2, 3, 4, 5]));

//Filter Array:
function filterArray(numbers) {
    return numbers.filter(number => number > 10);
}
console.log(filterArray([5, 12, 8, 20, 15]));

//Mathematical Functions:

//Factorial:
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}

//Prime Number Check:
console.log(factorial(5));
function Prime(n) {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(Prime(7));
console.log(Prime(10));

//Fibonacci Sequence:
function fibonacci(n) {
    let s = [0, 1];
    for (let i = 2; i < n; i++) {
        s[i] = s[i - 1] + s[i - 2];
    }
    return s.slice(0, n);
}
console.log(fibonacci(8));
