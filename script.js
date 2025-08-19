// ------------------- String Functions -------------------
function reverseString(str) {
    return str.split("").reverse().join("");
  }
  
  function countCharacters(str) {
    return str.length;
  }
  
  function capitalizeWords(sentence) {
    return sentence
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  
  function runStringFunctions() {
    let str = document.getElementById("stringInput").value;
    let result = `
      Reverse: ${reverseString(str)} <br>
      Count: ${countCharacters(str)} <br>
      Capitalized: ${capitalizeWords(str)}
    `;
    document.getElementById("stringResults").innerHTML = result;
  }
  
  // ------------------- Array Functions -------------------
  function findMax(arr) {
    return Math.max(...arr);
  }
  
  function findMin(arr) {
    return Math.min(...arr);
  }
  
  function sumArray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
  }
  
  function filterArray(arr, condition) {
    return arr.filter(condition);
  }
  
  function runArrayFunctions() {
    let arr = document.getElementById("arrayInput").value.split(",").map(Number);
    let result = `
      Max: ${findMax(arr)} <br>
      Min: ${findMin(arr)} <br>
      Sum: ${sumArray(arr)} <br>
      Evens: ${filterArray(arr, num => num % 2 === 0).join(", ")}
    `;
    document.getElementById("arrayResults").innerHTML = result;
  }
  
  // ------------------- Math Functions -------------------
  function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
  }
  
  function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }
  
  function fibonacci(n) {
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
      sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence.slice(0, n);
  }
  
  function runMathFunctions() {
    let num = parseInt(document.getElementById("mathInput").value);
    let result = `
      Factorial: ${factorial(num)} <br>
      Prime?: ${isPrime(num)} <br>
      Fibonacci: ${fibonacci(num).join(", ")}
    `;
    document.getElementById("mathResults").innerHTML = result;
  }
  