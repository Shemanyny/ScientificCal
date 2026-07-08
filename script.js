const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
  display.value = value;
}

function getDisplayNumber() {
  return Number(display.value);
}

function formatResult(number) {
  if (isNaN(number) || number === Infinity || number === -Infinity) {
    return "Error";
  }

  return Number.parseFloat(number.toFixed(10)).toString();
}

function addNumber(number) {
  if (display.value === "0" || shouldResetDisplay || display.value === "Error") {
    updateDisplay(number);
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.value + number);
  }
}

function addDecimal() {
  if (shouldResetDisplay || display.value === "Error") {
    updateDisplay("0.");
    shouldResetDisplay = false;
    return;
  }

  if (!display.value.includes(".")) {
    updateDisplay(display.value + ".");
  }
}

function chooseOperator(nextOperator) {
  if (operator !== null && !shouldResetDisplay) {
    calculate();
  }

  firstNumber = getDisplayNumber();
  operator = nextOperator;
  shouldResetDisplay = true;
}

function calculate() {
  if (operator === null || shouldResetDisplay) {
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
    result = firstNumber ** secondNumber;
  }

  updateDisplay(formatResult(result));
  firstNumber = null;
  operator = null;
  shouldResetDisplay = true;
}

function useFunction(functionName) {
  const number = getDisplayNumber();
  let result;

  if (functionName === "sin") {
    result = Math.sin(number * Math.PI / 180);
  } else if (functionName === "cos") {
    result = Math.cos(number * Math.PI / 180);
  } else if (functionName === "tan") {
    result = Math.tan(number * Math.PI / 180);
  } else if (functionName === "log") {
    result = Math.log10(number);
  } else if (functionName === "sqrt") {
    result = Math.sqrt(number);
  }

  updateDisplay(formatResult(result));
  shouldResetDisplay = true;
}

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

function clearCalculator() {
  firstNumber = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay("0");
}

function backspace() {
  if (shouldResetDisplay || display.value === "Error" || display.value.length === 1) {
    updateDisplay("0");
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.value.slice(0, -1));
  }
}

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

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    handleAction(button.dataset.action, button.dataset.value);
  });
});

document.addEventListener("keydown", function(event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    addNumber(key);
  } else if (key === ".") {
    addDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/" || key === "^") {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearCalculator();
  }
});
