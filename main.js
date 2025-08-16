const arry = [2, 4, 9, 10, 45, 67, 8, 90];

console.log(arry);

const newarry = [];

for (let i = 0; i < arry.length; i++) {
  if (arry[i] % 2 === 0) {
    newarry.push(arry[i]);
  }
}

console.log(newarry);
