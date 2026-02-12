
// დავალება 3.1

let num1 = 7.45, num2 = '13.56';
num2 = Number(num2);
num1 = Math.round(num1);
num2 = Math.round(num2);
let result = num1 * num2;
document.write(result);



// დავალება 3.2

// let num1 = 20.3;
// let num2 = 27.2;
// let sum = num1 + num2;
// let result = Math.round(sum * 100) / 100;
// document.write(result);



// დავალება 3.3
// let num = 77;
// let sqrtNum = Math.sqrt(num);
// let result = Math.round(sqrtNum * 10) / 10;
// console.log(result);


// დავალება 3.4
// let num = 3.55;
// let cubed = Math.pow(num, 3);
// let result = Math.round(cubed * 100) / 100;
// console.log(result);


// დავალება 3.5
function info(text) {
    alert(text);
}

info("გამარჯობა!");


// დავალება 3.6
function exponentiation(num1, num2) {
    let result = Math.pow(num1, num2);
    alert(result);
    return result;
}

let answer = exponentiation(2, 3);


// დავალება 3.7
function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));


// დავალება 3.8
function getSubstring(text, length) {
    return text.substring(0, length);
}

console.log(getSubstring("გამარჯობა", 4));
console.log(getSubstring("Hello World", 5));


// დავალება 3.9
function address(addr) {
    let element = document.getElementById("my-Address");
    element.innerHTML += " " + addr;
}

let userAddress = prompt("შეიყვანეთ თქვენი მისამართი:");
address(userAddress);


// დავალება 3.10
function multiplyAndRound(num1, num2, decimalPlaces) {
    let product = num1 * num2;
    let multiplier = Math.pow(10, decimalPlaces);
    return Math.round(product * multiplier) / multiplier;
}

console.log(multiplyAndRound(3.456, 2.789, 1));
console.log(multiplyAndRound(3.456, 2.789, 0));
console.log(multiplyAndRound(3.456, 2.789, 2));


// დავალება 3.11
function filterHTML(text) {
    return text.replaceAll("HTML", "");
}

let text1 = "მე ვსწავლობ HTML და HTML ძალიან მომწონს";
console.log(filterHTML(text1));


// დავალება 3.12
const squared = num => num * num;

console.log(squared(5));
console.log(squared(10));
console.log(squared(3));
