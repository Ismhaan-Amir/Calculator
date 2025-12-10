document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    let currentInput = '';
    let lastResult = '';
    let isResultDisplayed = false;

    // Function to update display
    const updateDisplay = (value) => {
        display.textContent = value || '0';
    };

    // Function to evaluate expression safely
    const evaluateExpression = (expr) => {
        try {
            // Replace × and ÷ with * and /
            expr = expr.replace(/×/g, '*').replace(/÷/g, '/');
            // Prevent invalid expressions (basic checks)
            if (/[^0-9+\-*/().\s]/.test(expr) || /\/0/.test(expr)) {
                throw new Error('Invalid expression');
            }
            return eval(expr).toString();
        } catch (error) {
            return 'Error';
        }
    };

    // Handle button clicks
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            if (value === 'C') {
                // Clear
                currentInput = '';
                lastResult = '';
                isResultDisplayed = false;
                updateDisplay('0');
            } else if (value === '⌫') {
                // Backspace
                if (isResultDisplayed) {
                    currentInput = '';
                    isResultDisplayed = false;
                } else {
                    currentInput = currentInput.slice(0, -1);
                }
                updateDisplay(currentInput || '0');
            } else if (value === '=') {
                // Evaluate
                if (currentInput) {
                    lastResult = evaluateExpression(currentInput);
                    updateDisplay(lastResult);
                    currentInput = lastResult;
                    isResultDisplayed = true;
                }
            } else {
                // Numbers, decimals, operators
                if (isResultDisplayed && !isNaN(value)) {
                    // Start new input after result
                    currentInput = value;
                    isResultDisplayed = false;
                } else if (isResultDisplayed && isNaN(value)) {
                    // Continue with operator after result
                    currentInput = lastResult + value;
                    isResultDisplayed = false;
                } else {
                    // Prevent multiple decimals in a number
                    if (value === '.' && currentInput.split(/[\+\-\*\/]/).pop().includes('.')) {
                        return;
                    }
                    // Prevent starting with operator (except after result)
                    if (!currentInput && ['+', '-', '*', '/'].includes(value)) {
                        return;
                    }
                    currentInput += value;
                }
                updateDisplay(currentInput);
            }
        });
    });
});