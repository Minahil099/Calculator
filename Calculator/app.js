const display = document.querySelector("#display");

const buttons = document.querySelectorAll("button");

let currentValue = "";

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if (value === "AC") {

            currentValue = "";

            display.value = "0";

        } else if (value === "=") {

            calculate();

        } else if (value === "×") {

            currentValue += "*";

            display.value = currentValue;

        } else if (value === "−") {

            currentValue += "-";

            display.value = currentValue;

        } else {

            currentValue += value;

            display.value = currentValue;
        }
    });
});


const calculate = () => {

    try {

        const result = Function(
            `"use strict"; return (${currentValue})`
        )();

        display.value = result;

        currentValue = result.toString();

    } catch (error) {

        display.value = "Error";

        currentValue = "";
    }
};