let fastnumber = document.getElementById("fastnumber");
let secendnumber = document.getElementById("secendnumber");
let oparetor = document.getElementById("oparetor");
let ancher = document.getElementById("ancher");

fastnumber.addEventListener("input", calculate);
secendnumber.addEventListener("input", calculate);
oparetor.addEventListener("input", calculate);

function calculate() {
    if (fastnumber.value === "" || secendnumber.value === "") {
        ancher.value = "";
        return;
    }

    let num1 = Number(fastnumber.value);
    let num2 = Number(secendnumber.value);
    let op = oparetor.value.trim();

    if (op === "+") {
        ancher.value = num1 + num2;
    } else if (op === "-") {
        ancher.value = num1 - num2;
    } else if (op === "*") {
        ancher.value = num1 * num2;
    } else if (op === "/") {
        ancher.value = num2 === 0 ? "Cannot divide by 0" : num1 / num2;
    } else if (op === "%") {
        ancher.value = num2 === 0 ? "Cannot divide by 0" : num1 % num2;
    } else {
        ancher.value = "";
    }
}
