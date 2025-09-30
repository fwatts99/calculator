// --- State ---

let firstOperand = null;
let currentOperator = null; // '+', '-', '*', '/'
let secondOperand = null;

let displayValue = '0';
let isResultShown = false;

let shouldResetDisplay = false; // next digit should replace the screen (after an operator or result)

//---- Dom cache ----

const display = document.querySelector('.display');
const digitButtons = document.querySelectorAll('.digit');
const clearButton = document.querySelector(".clear");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const dotButton = document.querySelector(".dot")
const backspaceButton = document.querySelector(".backspace")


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
    case "−":
      return subtract(a, b);
    case "*":
    case "x":
    case "X":
      return multiply(a, b);
    case "/":
    case "÷":
      return divide(a, b);
    default:
      return 'ERR_OP'; // Error: Unknown operator
  }
};

// --- format numbers

function formatNumber(n) {
    if (!Number.isFinite(n)) return "Nope 🤨";  // guard inf/NaN
    // 12 significant digits, then strip trailing zeros and dot
    const s = n.toPrecision(12);
    const trimmed = s.replace(/\.?0+($|e)/, '$1');
    return trimmed.length > 14 ? trimmed.slice(0, 14) : trimmed;
}

// --- Display updater ---

function updateDisplay() {
    // Fallback if something weird passes in (e.g. undefined)
    display.textContent = String(displayValue);
}

// --- Digit buttons, build the current number ---
digitButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const digit = btn.dataset.digit ?? btn.textContent.trim();

        if (isResultShown || shouldResetDisplay) {
            // Start a fresh number after showing a result or after an operator
            displayValue = digit;
            isResultShown = false;
            shouldResetDisplay = false;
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
    shouldResetDisplay = false;

    // Update screen
    updateDisplay();
});

// --- Operator buttons ---

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const op = btn.dataset.op ?? btn.textContent.trim();

        // consecutive operator presses: just swap operator, don't compute
        if (currentOperator && shouldResetDisplay) {
            currentOperator = op;
            return;
        }

        if (firstOperand === null) {
            // First time choosing an operator: stash the first number
            firstOperand = Number(displayValue);
            currentOperator = op;
            shouldResetDisplay = true;  // next digit replaces
            isResultShown = false;
            return;
        }

        // If we already have first + operator and the user typed a second number, compute immediately (chained operation)
        if (!shouldResetDisplay && currentOperator != null) {
            const secondOperand = Number(displayValue);
            const result = operate(currentOperator, firstOperand, secondOperand);

            if (result === "ERR") {
                displayValue = "Nope 🤨";
                firstOperand = null;    // carry forward
                currentOperator = null; // store the new operator
                isResultShown = true;   // next digit should replace
                shouldResetDisplay = true;
            } else if (result === "ERR_OP") {
                displayValue = "Op?";
                firstOperand = null;
                currentOperator = null;
                isResultShown = true;
                shouldResetDisplay = true;
            } else {
                displayValue = formatNumber(result); // <-- show it
                firstOperand = result;               // <-- carry forward
                currentOperator = op;                // <-- store the *new* operator
                isResultShown = true;                // next digit replaces
                shouldResetDisplay = true;
            }
            updateDisplay();
            return;
        }

        // no new digits yet: just ipdate operator
        currentOperator = op;
        shouldResetDisplay = true; // <-- key: next digit replaces display
    });
});

// --- Equals button ---

equalsButton.addEventListener("click", () => {
    // Only run if we have enough info to compute
    if (firstOperand !== null && currentOperator != null) {
        const secondOperand = Number(displayValue);
        const result = operate(currentOperator, firstOperand, secondOperand);

        if (result === "ERR") {
            // Handle divide by zero
            displayValue = "Nope 🤨";
            firstOperand = null;
            currentOperator = null;
        } else {
            // Normal result
            displayValue = formatNumber(result);    // <-- use formatter
            firstOperand = result;  // carry forward result
            currentOperator = null; // clear operator
            isResultShown = true;   // next digit replaces
            shouldResetDisplay = true;
        }
    
        updateDisplay();
    }
});


// --- Dot botton ---

dotButton.addEventListener("click", () => {
    if (isResultShown || shouldResetDisplay) {
        // start with fresh "0."
        displayValue = "0.";
        isResultShown = false;
        shouldResetDisplay = false;
    } else if (!displayValue.includes(".")) {
        // only add if not already present
        displayValue += "."
    }
    updateDisplay();
});


// --- Backspace button ---

backspaceButton.addEventListener("click", () => {
    if (isResultShown) {
        // if showing a result, reset to "0"
        displayValue = "0"
        isResultShown= false;
        shouldResetDisplay = false;
    } else if (displayValue.length > 1) {
        // chop off last character
        displayValue = displayValue.slice(0, -1);
    } else {
        // if only one digit left, go back to "0"
        displayValue = "0"
    }
    updateDisplay();
});









updateDisplay()