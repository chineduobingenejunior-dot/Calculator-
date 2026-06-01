let currentInput = "";
let previousInput = "";
let operation = null;

const display = document.getElementById("display");

// Appends numbers or decimals to the current tracker
function appendNumber(number) {
    // Prevent multiple decimals in one number
    if (number === "." && currentInput.includes(".")) return;
    
    currentInput += number;
    updateDisplay();
}

// Stores the active operator and moves current data to background storage
function appendOperator(op) {
    if (currentInput === "") return;
    
    // If an operator is pressed while an expression is already ready, calculate first
    if (previousInput !== "") {
        calculate();
    }
    
    operation = op;
    previousInput = currentInput;
    currentInput = "";
}

// Clears tracking variables and resets UI
function clearDisplay() {
    currentInput = "";
    previousInput = "";
    operation = null;
    updateDisplay();
}

// Updates the view screen text
function updateDisplay() {
    display.value = currentInput || previousInput || "0";
}

// Performs explicit mathematical calculations safely
function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    // Stop if any required value is missing
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "*":
            result = prev * current;
            break;
        case "/":
            if (current === 0) {
                alert("Cannot divide by zero!");
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    currentInput = result.toString();
    operation = null;
    previousInput = "";
    updateDisplay();
}
