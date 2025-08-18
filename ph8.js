function reverseString(str) {
  return str.split("").reverse().join("");
}



// 2
function countVowels(str) {
  let cnt = 0;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toUpperCase();
    if (ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U') {
      cnt++;
    }
  }
  return cnt;
}

// 3
function isPalindrome(str) {
 
  str = str.toLowerCase();

  for (let i = 0; i < str.length / 2; i++) {
    if (str[i] !== str[str.length - 1 - i]) {
      return false; 
    }
  }

  return true; 
}

//4
function findLargest(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]; 
    }
  }
  return largest;
}

//5
function removeDuplicates(arr) {
  let result = []; 

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]); 
    }
  }

  return result;
}


//6
function sum(arr) {
  let sum = 0; 

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i]; 
  }

  return sum;
}

//7
function getEvenNumbers(arr) {
  let evenNumbers = []; 

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) { 
      evenNumbers.push(arr[i]); 
    }
  }

  return evenNumbers;
}

//8
function capitalizeWords(str) {
  let words = str.split(" ");

  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }

  return words.join(" ");
}

//9
function factorial(n) {
  let result = 1; 

  for (let i = 1; i <= n; i++) {
    result = result * i; 
  }
  return result;
}


//10
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } 
    else if (i % 3 === 0) {
      console.log("Ping");
    } 
    else if (i % 5 === 0) {
      console.log("Pong");
    } 
    else {
      console.log(i);
    }
  }
}

// Example:
// console.log(reverseString("hello"));
// console.log(countVowels("Programming"));
// console.log(isPalindrome("madam"));
// const numbers = [5, 1, 9, 3];
// console.log(findLargest(numbers)); 
// const numbers = [1, 2, 2, 3, 4, 4];
// console.log(removeDuplicates(numbers));
// const numbers = [1, 2, 3, 4];
// console.log("Sum of numbers:", sum(numbers));
// const numbers = [1, 2, 3, 4, 5, 6];
// console.log(getEvenNumbers(numbers));
// const input = "hello world";
// console.log(capitalizeWords(input));
// console.log(factorial(5)); 
// pingPong();