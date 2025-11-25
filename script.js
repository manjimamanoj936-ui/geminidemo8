let display = document.getElementById('result');
let currentNumber = '';
let operator = '';
let firstNumber = '';

function appendNumber(number) {
    currentNumber += number;
    display.value = currentNumber;
}

function setOperator(op) {
    operator = op;
    firstNumber = currentNumber;
    currentNumber = '';
}

function clearDisplay() {
    currentNumber = '';
    operator = '';
    firstNumber = '';
    display.value = '';
}

function calculate() {
    let result;
    switch (operator) {
        case '+':
            result = parseFloat(firstNumber) + parseFloat(currentNumber);
            break;
        case '-':
            result = parseFloat(firstNumber) - parseFloat(currentNumber);
            break;
        case '*':
            result = parseFloat(firstNumber) * parseFloat(currentNumber);
            break;
        case '/':
            result = parseFloat(firstNumber) / parseFloat(currentNumber);
            break;
    }
    display.value = result;
    currentNumber = result;
    operator = '';
    firstNumber = '';
}