// 1. Input => Array of objects
// 2. Output => Single value of number
// 3. Psuedo-code =>
// i. variable totalPrice for accumulator
// ii. for loop an array
// iii. sum each price into variable
// iv. return totalPrice

const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1000 },
  { name: "Tablet", price: 300 },
];

// Brute Force
// let totalPrice = 0;

// for (let i = 0; i < products.length; i++) {
//   totalPrice += products[i].price;
// }

// console.log(`${totalPrice}: is the total price of all products`);

// Optimized Code
const totalPrice = products.reduce((acc, currVal) => {
  return acc + currVal.price;
}, 0);

console.log(`${totalPrice}: is the total price of all products`);
