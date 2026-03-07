## 1️⃣ Difference between var, let, and const
In JavaScript, we use var, let, and const to declare variables. The main difference between them is how they handle scope and reassignment.

### var
var is the older way of declaring variables in JavaScript. It has function scope, which means the variable can be used anywhere inside the function where it is created.

One issue with var is that it allows variables to be declared more than once, which can sometimes cause bugs.

javascript: 
var x = 10;
var x = 20; // allowed

Because of this, developers usually avoid using var in modern JavaScript.

### let
let was added in ES6 and is now commonly used. It has block scope, meaning the variable only exists inside the {} block where it is declared.
Example:

javascript:
if (true) {
  let number = 5;
}
console.log(number); // Error

Another benefit is that let cannot be declared again in the same scope.

### const
const is also block-scoped like let, but it is used for variables that should not be reassigned.

javascript:
const age = 21;
age = 22; // error

However, if the variable is an object or array, the values inside it can still be changed.

javascript:
const numbers = [1,2,3];
numbers.push(4); // this works

So basically, const prevents the variable from pointing to a new value.


## 2️⃣ What is the Spread Operator (...)?
The spread operator (...) is used to expand values from arrays or objects.

It is often used to copy or combine data.

Example with arrays:

javascript:
const arr1 = [1,2,3];
const arr2 = [...arr1, 4,5];

Now, arr2 becomes:
[1,2,3,4,5]

Example with objects:

javascript:
const user = {name: "John", age: 20};
const updatedUser = {...user, age: 21};

This copies the properties from user and updates the age.

The spread operator is very useful when working with arrays and objects because it keeps the original data unchanged.

## 3️⃣ Difference between map(), filter(), and forEach()

These three methods are used with arrays to go through each element, but they are used for different things.

### forEach()

forEach() runs a function for each element in the array.

javascript:
const numbers = [1,2,3];

numbers.forEach(num => {
  console.log(num);
});

It is mainly used when you want to perform an action, like printing values. It does not return a new array.


### map()
map() creates a new array by changing each element.

javascript:
const numbers = [1,2,3];
const doubled = numbers.map(num => num * 2);

Result:
[2,4,6]

So, map() is useful when you want to transform data.


### filter()
filter() returns a new array containing elements that match a condition.

javascript:
const numbers = [1,2,3,4];
const evenNumbers = numbers.filter(num => num % 2 === 0);

Result:
[2,4]

So filter() is used when you want to keep only certain values.

## 4️⃣ What is an Arrow Function?
An arrow function is a shorter way of writing a function in JavaScript. It was introduced in ES6 and is commonly used in modern code.

Traditional function:
javascript:
function add(a, b) {
  return a + b;
}

Arrow function:
javascript:
const add = (a, b) => {
  return a + b;
};

If the function only returns one value, it can be written even shorter:

javascript:
const add = (a, b) => a + b;

Arrow functions are often used with array methods like map() and filter().

## 5️⃣ What are Template Literals?
Template literals are a way to write strings using backticks (`) instead of quotes.
They allow variables to be inserted directly inside the string using ${}.

Example:

javascript:
const name = "Alex";
const age = 21;
const text = "My name is ${name} and I am ${age} years old.";

This makes it easier to combine strings and variables compared to older methods.

Template literals also allow multi-line strings.

javascript:
const message ="
Hello
This is a multi-line string
";