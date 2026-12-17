// Selfwork 1

let num1 = 1;
let num2 = 2;
let num3 = 3;
let num4 = 4;
let num5 = 5;

let sum = num1 + num2 + num3 + num4 + num5;
let average = sum / 5;

console.log(average);


// Selfwork 2

let currentDate = 2026;
let dateOfBirth = 2000;

let age = currentDate - dateOfBirth;
let yearsToHundred = 100 - age;

console.log(`Hai ${age} anni e ti mancano ${yearsToHundred} anni per compierne 100`);
console.log('Hai', age, 'anni e ti mancano', yearsToHundred, 'anni per compierne 100');


// Selfwork 3

// let userValue = Number(prompt('Insert a number'));
// let userValue2 = Number(prompt('Insert a second number'));

// let sum2 = userValue + userValue2;
// let subtraction = userValue - userValue2;
// let multiplication = userValue * userValue2;
// let division = userValue / userValue2;
// let power = userValue ** userValue2;

// console.log(`Con i numeri da te scelti, i risultati delle varie operazioni sono: somma ${sum2}, sottrazione ${subtraction}, moltiplicazione ${multiplication}, divisione ${division}, potenza ${power}`);


// Selfwork 4

let numberOfCats = 25;
let catsInRow = 5;

let rows = Math.floor(numberOfCats / catsInRow);

let extraCats = numberOfCats % catsInRow;

let missingCats = catsInRow - extraCats;

console.log(`Ci sono ${rows} file di gatti e ne mancano ${missingCats} per una nuova fila, con un avanzo di ${extraCats}`);