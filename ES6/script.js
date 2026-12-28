"use strict";

//* Task 1 self invoke

(function (a, b) {
  alert(a + b); 
})(12, 8);

//* Task 2  filter/foreach/map/reduce
const numbers = [3, 8, 5, 2, 7, 4];
const odds = numbers.filter(n => n % 2 == 1);
console.log(odds); 

numbers.forEach(n => {
  if (n % 2 === 0) {
    console.log(n); 
  }
    
});
const squares = numbers.map(n => n * n);
console.log(squares);

const sumOddSquares = list => list
  .filter(n => n % 2 !== 0)
  .map(n => n * n)
  .reduce((total, n) => total + n, 0);

console.log(sumOddSquares(numbers)); 
console.log(sumOddSquares([])); 


//* Task3 spreed operator
function sum(...prices) {
  return prices.reduce((total, price) => total + price, 0);
}
console.log(sum(...[25, 40, 30])); 

//* Task 4 destructure

const student = {
    stName:"Esraa",
    uni:"Bani Suef ",
    faculty:"computer science",
    grade: 85
}
const {stName,uni,faculty,grade} = student;
console.log(`${stName} studies ${faculty} at ${uni}. 
    final grade is ${grade}`);

//* task 5  this

const drink ={
    price:50,
    cost(qty,fee){
        return this.price * qty * fee
    }
}
const totalcost = drink.cost;
console.log(totalcost.call(drink,2,5));
console.log(totalcost.apply(drink,[2,5]));


const twoDrinks = drink.cost.bind(drink, 2);
console.log(twoDrinks(5));


drink.showLater = function () {
  setTimeout(() => console.log(this.cost(2, 5)), 1000); 
};
drink.showLater();

//* task 6 clousre

const teaCount = document.getElementById("teaCount");
const coffeeCount = document.getElementById("coffeeCount");

function Counter(){
    let count =0
    return  () => ++count;
}
const teaCounter = Counter();
const coffeeCounter = Counter();
var anothertea= teaCounter;

document.getElementById("teaBtn").addEventListener("click", () => {
  teaCount.textContent = teaCounter();
});
document.getElementById("coffeeBtn").addEventListener("click", () => {
  coffeeCount.textContent = coffeeCounter();
});



// * task 7 let ,var
var varNums = [];
for (var i = 0; i < 3; i++) {
  varNums.push(() => i);
}
console.log(varNums.map(fn => fn())); 
var letNums = [];
for (let j = 0; j < 3; j++) {
  letNums.push(() => j);
}
console.log(letNums.map(fn => fn())); 
