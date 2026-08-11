// Screen and button elements
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// Calculator state:
// - `firstNumber`: the number stored before pressing an operator
// - `operator`: which math operator was chosen (+, -, *, /, ^)
// - `shouldResetDisplay`: when true, the next number press replaces the screen
let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;

// Put a value on the calculator screen
function updateDisplay(value) {
  display.value = value;
}

// Read the screen and convert it to a JavaScript Number
function getDisplayNumber() {
  return Number(display.value);
}

// Make the result look nice: catch errors and trim long decimals
function formatResult(number) {
  if (isNaN(number) || number === Infinity || number === -Infinity) {
    return "Error"; // invalid math (like division by 0)
  }

  // Round to 10 decimal places to avoid long floating-point tails
  return Number.parseFloat(number.toFixed(10)).toString();
}

// Add a digit to the screen (or replace it if starting a new number)
function addNumber(number) {
  if (
    display.value === "0" ||
    shouldResetDisplay ||
    display.value === "Error"
  ) {
    // start fresh with the new digit
    updateDisplay(number);
    shouldResetDisplay = false;
  } else {
    // append the digit
    updateDisplay(display.value + number);
  }
}

// Add a decimal point if there isn't one already
function addDecimal() {
  if (shouldResetDisplay || display.value === "Error") {
    // starting a new number that begins with 0.
    updateDisplay("0.");
    shouldResetDisplay = false;
    return;
  }

  if (!display.value.includes(".")) {
    updateDisplay(display.value + ".");
  }
}

// User chose an operator: save current number and operator
function chooseOperator(nextOperator) {
  if (operator !== null && !shouldResetDisplay) {
    // if there is a pending operator, do that calculation first
    calculate();
  }

  firstNumber = getDisplayNumber();
  operator = nextOperator;
  // next digit press should start a new number
  shouldResetDisplay = true;
}

// Run the pending operation between `firstNumber` and the current screen
function calculate() {
  if (operator === null || shouldResetDisplay) {
    // nothing to do
    return;
  }

  const secondNumber = getDisplayNumber();
  let result;

  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    result = firstNumber / secondNumber;
  } else if (operator === "^") {
    result = firstNumber ** secondNumber; // exponentiation
  }

  updateDisplay(formatResult(result));
  // reset state so a new calculation can start
  firstNumber = null;
  operator = null;
  shouldResetDisplay = true;
}

// Scientific functions: trig, log, sqrt. Input is treated as degrees for trig.
function useFunction(functionName) {
  const number = getDisplayNumber();
  let result;

  if (functionName === "sin") {
    // convert degrees to radians
    result = Math.sin((number * Math.PI) / 180);
  } else if (functionName === "cos") {
    result = Math.cos((number * Math.PI) / 180);
  } else if (functionName === "tan") {
    result = Math.tan((number * Math.PI) / 180);
  } else if (functionName === "log") {
    result = Math.log10(number); // base-10 log
  } else if (functionName === "sqrt") {
    result = Math.sqrt(number); // square root
  }

  updateDisplay(formatResult(result));
  shouldResetDisplay = true;
}

// Calculate factorial (n!). Only works for non-negative integers
function factorial() {
  const number = getDisplayNumber();

  if (number < 0 || !Number.isInteger(number)) {
    updateDisplay("Error");
    shouldResetDisplay = true;
    return;
  }

  let result = 1;

  for (let count = 2; count <= number; count++) {
    result *= count;
  }

  updateDisplay(formatResult(result));
  shouldResetDisplay = true;
}

// Reset calculator to its initial state
function clearCalculator() {
  firstNumber = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay("0");
}

// Remove the last character on the display
function backspace() {
  if (
    shouldResetDisplay ||
    display.value === "Error" ||
    display.value.length === 1
  ) {
    updateDisplay("0");
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.value.slice(0, -1));
  }
}

// Decide what to do when a button is pressed
function handleAction(action, value) {
  if (action === "number") {
    addNumber(value);
  } else if (action === "decimal") {
    addDecimal();
  } else if (action === "operator") {
    chooseOperator(value);
  } else if (action === "equals") {
    calculate();
  } else if (action === "function") {
    useFunction(value);
  } else if (action === "factorial") {
    factorial();
  } else if (action === "clear") {
    clearCalculator();
  } else if (action === "backspace") {
    backspace();
  }
}

// Wire up button clicks to the handler
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleAction(button.dataset.action, button.dataset.value);
  });
});

// Keyboard support for basic keys
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    addNumber(key);
  } else if (key === ".") {
    addDecimal();
  } else if (
    key === "+" ||
    key === "-" ||
    key === "*" ||
    key === "/" ||
    key === "^"
  ) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearCalculator();
  }
});
