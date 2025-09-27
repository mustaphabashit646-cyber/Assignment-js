// 1
// Q1

let name = "Shina Dc";
let age = 25;
let youareStudent = true;
let dataTypes = ["string", "number", "boolean", "array", "object"];
let person = {
    name: "Shina Dc",
    age: 25,
    country: "London"
};

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", youareStudent);
console.log("Data Types:", dataTypes);
console.log("Person:", person);


// 2
// Q2

function calculate(num1, num2) {
    let sum = num1 + num2;
    let difference = num1 - num2;
    let product = num1 * num2;

    console.log("Sum:", sum);
    console.log("Difference:", difference);
    console.log("Product:", product);
}

calculate(10, 2);


// 3
// Q3

function checkNumber(num) {
    if (num > 0) {
        console.log("Positive");
    } else if (num < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}

checkNumber(5);
checkNumber(-3);
checkNumber(0); 


// Q4

function checkVoting(age) {
    if (age >= 18) {
        console.log("You can vote");
    } else {
        console.log("You cannot vote");
    }
}

checkVoting(20);
checkVoting(16);


// 4
// Q5

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Q6

let i = 2;
while (i <= 20) {
    console.log(i);
    i += 2;
}


// 5
// Q7

function multiply(a, b) {
    return a * b;
}

console.log(multiply(2, 3));
console.log(multiply(4, 5));
console.log(multiply(6, 7));


// Q8

function checkGrade(score) {
    return score >= 50 ? "Credit" : "Fail";
}

console.log(checkGrade(60));
console.log(checkGrade(40));


// 6
// Q9

let globalSco = "Global";

function outerFunction() {
    let localSco = "Local";

    if (true) {
        let blockSco = "Block";
        console.log("Inside block:", globalSco, localSco, blockSco);
    }

    console.log("Inside function:", globalSco, localSco);
}

console.log("Global scope:", globalSco);
outerFunction();


// Q10

let headings = document.getElementsByTagName("h1");
headings[0].textContent = "Hello How're you doing!";

for (let i = 0; i < headings.length; i++) {
    headings[i].textContent = "DOM";
}


// Q11

let paragraphs = document.querySelectorAll("p");
paragraphs[1].style.color = "blue";

paragraphs.forEach(p => p.style.backgroundColor = "gray");


// Q12

let newParagraph = document.createElement("p");
newParagraph.textContent = "Hello, Shina";
document.body.appendChild(newParagraph);

for (let i = 1; i <= 5; i++) {
    let paragraph = document.createElement("p");
    paragraph.textContent = `Paragraph ${i}`;
    document.body.appendChild(paragraph);
}
