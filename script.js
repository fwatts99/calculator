// --- State ---

let firstOperand = null;
let currentOperator = null; // '+', '-', '*', '/'
let secondOperand = null;

let displayValue = '0';
let isResultShown = false;

//---- Dom cache ----

const display = document.querySelector('.display');
const digitButtons = document.querySelectorAll('.digit');
const clearButton = document.querySelector(".clear");
const operatorButtons = document.querySelectorAll(".operator");


// --- Basic Math Operations ---

const add = (a, b) => a + b;

const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
  if (b === 0) return "ERR"; // handle divide by zero
  return a / b;
};

//---- Basic operation function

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

// --- Display updater ---

function updateDisplay() {
    // Fallback if something weird passes in (e.g. undefined)
    display.textContent = String(displayValue);
}

// --- Digit buttons, build the current number ---
digitButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const digit = btn.dataset.digit ?? btn.textContent.trim();

        if (isResultShown) {
            // Start new calculation after result is shown
            displayValue = digit;
            isResultShown = false;
        } else if (displayValue === '0') {
            // Replace initial zero
            displayValue = digit;
        } else {
            // Append digit
            displayValue += digit;
        }

        updateDisplay();
    });
});

// --- Clear button ---

clearButton.addEventListener("click", () => {
    // Reset all state
    displayValue = "0";
    firstOperand = null;
    currentOperator = null;
    isResultShown = false;

    // Update screen
    updateDisplay();
});

// --- Operator buttons ---

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const op = btn.dataset.op ?? btn.textContent.trim();

        if (firstOperand === null) {
            // Store the first number
            firstOperand = Number(displayValue);
        }

        // Save the chosen operator
        currentOperator = op;

        // Reset flag so the next digit click builds a new number
        isResultShown = false;

        console.log("firstOperand:", firstOperand, "operator:", currentOperator);
    });
});