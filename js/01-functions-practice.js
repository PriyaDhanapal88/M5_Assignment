//STEP 1
//  Function to divide a number by 2
function halfNumber(num) {
  const result = num / 2;
  console.log(`Half of ${num} is ${result}.`);
  return result;
}
//STEP 2
// Function to square a number
function squareNumber(num) {
  const result = num * num;
  console.log(`The result of squaring the number ${num} is ${result}.`);
  return result;
}
//STEP 3
// Function to calculate percentage
function percentOf(part, whole) {
  const result = (part / whole) * 100;
  console.log(`${part} is ${result}% of ${whole}.`);
  return result;
}

//STEP 4
//Function to find modulus
function findModulus(num1, num2) {
  const result = num2 % num1;
  console.log(`${result} is the modulus of ${num1} and ${num2}.`);
  return result;
}

//STEP 5
halfNumber(5);         // Logs: Half of 5 is 2.5.
squareNumber(3);       // Logs: The result of squaring the number 3 is 9.
percentOf(2, 4);       // Logs: 2 is 50% of 4.
findModulus(4, 10);    // Logs: 2 is the modulus of 4 and 10.