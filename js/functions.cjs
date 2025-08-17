//  1-task
//  Function Declaration
function showAge(age) {
  console.log(`Sizning yoshingiz: ${age}`);
}
showAge(18);


// 2-task
//  Function Declaration
function sum(a, b) {
  console.log(a + b);
}
sum(99, 99);



// 3-task
//  Function Declaration
function nameD(name) {
  console.log(`Salom, ${name}!`);
}
nameD("Xumoyun");


// 4-taskni qilib bergansz:)

//   5-task
//  Function Declaration
function PerimeterD(length, width) {
  console.log(2 * (length + width));
}
PerimeterD(10, 8);



//   6-task
//  Function Declaration
function triangleSidesD(a, b, c) {
  console.log(`Tomon a: ${a}`);
  console.log(`Tomon b: ${b}`);
  console.log(`Tomon c: ${c}`);
}
triangleSidesD(3, 4, 5);



//   7-task
//  Function Declaration
function squareD(number) {
  console.log(number * number);
}
squareD(5);



//   8-task
//  Function Declaration
function animalD(name, age) {
  console.log(` ${name} ${age} yoshda.`);
}

animalD("Chaqmoq Makvin", 27);



//   9-task
// Function Declaration
function HelloD() {
  console.log("Salom Dunyo!");
}
HelloD();



//   10-task
// Function Declaration

function NamesD(name1, name2, name3, name4, name5) {
  console.log(name1);
  console.log(name2);
  console.log(name3);
  console.log(name4);
  console.log(name5);
}

NamesD("Po", "Shifu", "Ugvey", "Yolbars", "Anu yashil chigirtka");

module.exports = {showAge, sum, nameD, PerimeterD, triangleSidesD, squareD, animalD, HelloD, NamesD}
