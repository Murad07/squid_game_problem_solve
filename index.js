
function reverseString(s) {
    let reversedString = "";

    for (let i = s.length - 1; i >= 0; i--) {
        reversedString += s[i];
    }

    return reversedString;
}




function fizzBuzz(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("FizzBuzz");
        } else if (i % 3 === 0) {
            result.push("Fizz");
        } else if (i % 5 === 0) {
            result.push("Buzz");
        } else {
            result.push(i);
        }
    }

    return result;
}




function findLargestNumber(nums) {
    let max = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > max) {
            max = nums[i];
        }
    }

    return max;
}




function isPalindrome(s) {
    const cleanStr = s.toLowerCase().replace(/[^a-z0-9]/g, "");

    let left = 0;
    let right = cleanStr.length - 1;

    while (left < right) {
        if (cleanStr[left] !== cleanStr[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}




function sumArray(nums) {
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
    }

    return sum;
}




function countVowels(s) {
    let count = 0;
    const vowels = "aeiou";

    const lowerStr = s.toLowerCase();

    for (let i = 0; i < lowerStr.length; i++) {
        if (vowels.includes(lowerStr[i])) {
            count++;
        }
    }

    return count;
}




function findMinimum(nums) {
    let min = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < min) {
            min = nums[i];
        }
    }

    return min;
}



function isPrime(n) {
    if (n <= 1) {
        return false;
    }

    if (n === 2) {
        return true;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}




function celsiusToFahrenheit(celsius) {
    const fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;
}




function countOccurrences(s, char) {
    let count = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === char) {
            count++;
        }
    }

    return count;
}
