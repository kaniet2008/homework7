const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 
const sum = numbers.reduce((acc, num) => acc + num, 0);
const average = sum / numbers.length;

console.log( average);
