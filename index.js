console.log("Hello, World!");

let Name1 = "John Doe";
let surname = "Jane Smith";
let age = 25;
const PI = 3.14;

console.log("Name: ", Name1);
console.log("Age: ", age);
console.log("PI: ", PI);
console.log("Full Name: ", Name1 + " " + surname);

let a = 5;
let b = 10;
let c = a * b;

console.log("a * b = ", c);


/*
+ บวก
- ลบ
* คูณ
/ หาร
% หารเอาเศษ
*/

/**  
 == คือ เท่ากับ
 != คือ ไม่เท่ากับ
 < คือ น้อยกว่า
 > คือ มากกว่า
 <= คือ น้อยกว่าหรือเท่ากับ
 >= คือ มากกว่าหรือเท่ากับ
*/

let num1 = 10;
let num2 = 20;
let total = num1 + num2;
console.log("Total: ", total);

if (num1 = num2) {
    console.log("มันเท่ากัน");
}

// if else
if (num1 < num2) {
    console.log("num1 น้อยกว่า num2");
} else {
    console.log("num1 มากกว่า num2");
}

// if else if
if (num1 < num2) {
    console.log("num1 น้อยกว่า num2");
} else if (num1 > num2) {
    console.log("num1 มากกว่า num2");
} else {
    console.log("num1 เท่ากับ num2");
}

let score = 85;
if (score >= 90) {
    console.log("เกรด A");
} else if (score >= 80) {
    console.log("เกรด B");
} else if (score >= 70) {
    console.log("เกรด C");
} else if (score >= 60) {
    console.log("เกรด D");
} else {
    console.log("เกรด F");
}
