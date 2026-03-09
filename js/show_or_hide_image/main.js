// function car(id, color, power) {
//     this.id = id;
//     this.color = color;
//     this.power = power;
// }
// function showInfo(object) {
//     for (i in object) {
//         console.log(`${i} : ${object[i]}`);
//     }
// }
// let car1 = new car(12, "white", 2000);
// let car2 = new car(13, "green", 3000);
// let car3 = new car(14, "green", 4000);

// showInfo(car1);
// showInfo(car1);
// showInfo(car3);

let img = document.querySelector("img");

function show() {
    img.style.display = "block";
}

function hide() {
    img.style.display = "none";
}
