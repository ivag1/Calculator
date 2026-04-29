// 1. First, we get a reference to the calculator screen element
const screen = document.getElementById('screen');

// 2. Then, we get all calculator buttons
const buttons = document.querySelectorAll('.button');

// 3. We keep track of the current value shown on screen
let currentValue = '0';

// 4. When the page loads, we show the initial currentValue on screen
screen.value = currentValue;

// 5. Function to update the screen text from currentValue
function updateScreen() {
  screen.value = currentValue;
}

// 6. Function to clear the calculator and reset the screen
function clearCalculator() {
  currentValue = '0';
  updateScreen();
}

// 7. Function to calculate the result of the expression
function calculateResult() {
  try {
    // Function() is safer than eval() — it runs in its own scope so it can't
    // access or modify variables in this script
    const result = Function('"use strict"; return (' + currentValue + ')')();
    currentValue = String(result);
    updateScreen();
  } catch (error) {
    // If the expression is invalid (e.g. "5+"), show error and reset
    currentValue = '0';
    screen.value = 'Error';
  }
}

// 8. Function to handle button clicks
function handleButtonClick(value) {
  if (value === 'C') {
    clearCalculator();
    return;
  }

  if (value === '=') {
    calculateResult();
    return;
  }

  // 9. If the screen currently shows 0, replace it with the new value
  if (currentValue === '0' && value !== '.') {
    currentValue = value;
  } else {
    currentValue += value;
  }

  updateScreen();
}

// 10. Add click listeners to every button on the calculator
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    handleButtonClick(button.dataset.value);
  });
});
