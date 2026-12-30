
const display = document.getElementById("display");

let currentValue = "0";
let previousValue = null;
let operator = null;
let resetDisplay = false;

// Update calculator display
function updateDisplay() {
    display.value = currentValue;
}

// Add number
function addNumber(number) {
    if (resetDisplay) {
        currentValue = number;
        resetDisplay = false;
    } else {
        currentValue = currentValue === "0"
            ? number
            : currentValue + number;
    }

    updateDisplay();
}

// Add decimal point
function addDecimal() {
    if (resetDisplay) {
        currentValue = "0";
        resetDisplay = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {
    if (operator !== null && !resetDisplay) {
        calculate();
    }

    previousValue = Number(currentValue);
    operator = selectedOperator;
    resetDisplay = true;
}

// Perform calculation
function calculate() {
    if (operator === null || previousValue === null) {
        return;
    }

    const current = Number(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = previousValue + current;
            break;

        case "-":
            result = previousValue - current;
            break;

        case "*":
            result = previousValue * current;
            break;

        case "/":
            if (current === 0) {
                currentValue = "Error";
                previousValue = null;
                operator = null;
                resetDisplay = true;
                updateDisplay();
                return;
            }
            result = previousValue / current;
            break;
    }

    // Avoid floating-point display issues
    currentValue = String(
        Number(result.toPrecision(12))
    );

    previousValue = null;
    operator = null;
    resetDisplay = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    resetDisplay = false;

    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (resetDisplay || currentValue === "Error") {
        currentValue = "0";
        resetDisplay = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}

// Handle button clicks
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {

        if (button.dataset.number !== undefined) {
            addNumber(button.dataset.number);
        }

        if (button.dataset.operator) {
            chooseOperator(button.dataset.operator);
        }

        if (button.dataset.action === "decimal") {
            addDecimal();
        }

        if (button.dataset.action === "calculate") {
            calculate();
        }

        if (button.dataset.action === "clear") {
            clearCalculator();
        }

        if (button.dataset.action === "delete") {
            deleteNumber();
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
        addNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === ".") {
        addDecimal();
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});
