function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));

//------------OR--------------

// function sum(...numbers) {
//     let total = 0;
//
//     for (let i = 0; i < numbers.length; i++) {
//         total += numbers[i];
//     }
//
//     return total;
// }
//
// console.log(sum(1, 2, 3, 4, 5));