/*
Make sure to write the code for each task using only bracket notation.
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.
Task 2: Access and log all the elements in the array using bracket notation with
numbers.
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.
Task 4: Write a loop that prints all the items on the second shelf.
*/

// Task 1:

const bookArray = [["book1", "book2", "book3"],
                   ["book4", "book5", "book6"],
                   ["book7", "book8", "book9"]
];

const outputString = bookArray.join("\n");
console.log(outputString);

// Task 2: 

console.log(bookArray[0][0]);
console.log(bookArray[0][1]);
console.log(bookArray[0][2]);
console.log(bookArray[1][0]);
console.log(bookArray[1][1]);
console.log(bookArray[1][2]);
console.log(bookArray[2][0]);
console.log(bookArray[2][1]);
console.log(bookArray[2][2]);

// Task 3:

let item0 = "book1"
let item1 = "book2"
let item2 = "book3"
let item3 = "book4"
let item4 = "book5"
let item5 = "book6"
let item6 = "book7"
let item7 = "book8"
let item8 = "book9"
let row1 = [item0, item1, item2];
let row2 = [item3, item4, item5];
let row3 = [item6, item7, item8];

console.log(row1 + `\n` + row2 + `\n` + row3);

// Task 4:

const row02 = bookArray[1];
for (let i = 0; i < row02.length; i++) {
    console.log(row02[i]);
}