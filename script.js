const add = (a, b) => a + b;

const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
  if (b === 0) return "ERR"; // handle divide by zero
  return a / b;
};

//----

let firstOperand = null;
let currentOperator = null; // '+', '-', '*', '/'
let secondOperand = null;

//---

const operate = (operator, a, b) => {
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
    case "x":
      return multiply(a, b);
    case "/":
    case "÷":
      return divide(a, b);
    default:
      return 'ERR_OP'; // Error: Unknown operator
  }
};