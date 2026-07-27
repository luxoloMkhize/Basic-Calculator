let display = document.getElementById("display");

function clearDisplay() {
    display.value = "";
}

function appendToDisplay(value) {
    display.value += value;
}

function calculate() {
    try {
        // Evaluate the expression using JavaScript's eval function
        // Ensure that the expression is safe to evaluate
        let result = eval(display.value.replace('sqrt', 'Math.sqrt').replace('sin', 'Math.sin').replace('cos', 'Math.cos').replace('tan', 'Math.tan'));
        display.value = result;
    } catch (e) {
        display.value = "Error";
    }
}
