const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        
        if (result === Infinity || result === -Infinity || (isNaN(result) && expression.includes('/0'))) {
            display.value = "Can't divide by zero";
        } else {
            display.value = result;
        }
    } catch {
        display.value = "Error";
    }
}