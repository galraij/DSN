// function sum(x, y, z) {
//   return x + y + z;
// }

// const numbers = [1, 2, 3];

// console.log(sum(...numbers));
// // Expected output: 6

// console.log(sum.apply(null, numbers));
// // Expected output: 6




let meatArr = ["beef", "chicken"]
let vegetableArr = ["rabbit", "carrots", "potatoes", "lettuce"]
let meatArrNew
let vegetableArrNew

meatArrNew = [...meatArr, vegetableArr[0]];
vegetableArr.splice(0, 1)

console.log(meatArrNew);
console.log(vegetableArr)



