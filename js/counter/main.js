// function display(input) {
//     console.log(input);
// }
// function factorial(num1, haha) {
//     let result = 1;
//     for (let i = 1; i <= num1; i++) {
//         result *= i;
//     }
//     haha(result);
// }
// factorial(6, display);

// function count(num) {
//     console.log(num);
//     num--;
//     if (num >= 0) {
//         count(num);
//     }
// }

// count(12);

// function hello() {
//     let m = 1;
//     for (let i = 0; i < arguments.length; i++) {
//         m *= arguments[i];
//     }
//     return m;
// }
// console.log(hello(2, 3, 4));

// let greeting = (name) => {
//     console.log(`hello ${name}`);
// };
// greeting("ali");

// function Person(name, age) {
//     this.a = name;
//     this.b = age;
// }
// let person1 = new Person("ali", 21);
// console.log(`hello I am ${person1.a}, I am ${person1.b} years old`);

// function factorial(number) {
//     if (number == 0 || number == 1) {
//         return 1;
//     } else {
//         return number * factorial(number - 1);
//     }
// }
// function call(x, callback) {
//     return callback(x);
// }
// console.log(call(0, factorial));

let count = 0;
let counterElement = document.getElementById("counter");

function updateCounter() {
    counterElement.innerHTML = count;
}
function increase() {
    count++;
    updateCounter();
}
function decrease() {
    count--;
    updateCounter();
}
function reset() {
    count = 0;
    updateCounter();
}
