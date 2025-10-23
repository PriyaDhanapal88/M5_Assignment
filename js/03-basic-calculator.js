// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
  switch (operation) {
    case '+':
      return x + y;
    case '-':
      return x - y;
    case '*':
      return x * y;
    case '/':
      return y !== 0 ? x / y : "Error: Cannot divide by zero";
    default:
      return "Invalid operation";
  }
}

// COLLECT FIRST NUMBER FROM USER
let num1 = parseFloat(prompt("Enter the first number:"));

// COLLECT SECOND NUMBER FROM USER
let num2 = parseFloat(prompt("Enter the second number:"));

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
let operation = prompt("Enter the operation (+, -, *, /):");

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
let result = calculate(num1, num2, operation);
alert(`The result is: ${result}`);