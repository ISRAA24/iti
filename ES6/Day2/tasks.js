//* Q1
function Order(name, price, qty) {
  this.name = name;
  this.price = price;
  this.qty = qty;
}
Order.prototype.cost = function () {
  return this.price * this.qty;
};

const tea = new Order("Tea", 25, 2);
const coffee = new Order("Coffee", 40, 1);
console.log(tea.cost(), coffee.cost());        
console.log(tea.cost === coffee.cost);         

Order.prototype.currency = "EGP";
tea.currency = "USD";
console.log(tea.currency, coffee.currency);    
delete tea.currency;
console.log(tea.currency);                     

const empty = Object.create(Order.prototype);
console.log(empty.cost());                     
empty.price = 25;
empty.qty = 2;
console.log(empty.cost());     


//* Q2
class Order {
  #qty;
  constructor(name, price, qty) {
    this.name = name;
    this.price = price;
    this.qty = qty; 
  }
  get qty() {
    return this.#qty;
  }
  set qty(value) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new RangeError(`qty must be a positive integer, got ${value}`);
    }
    this.#qty = value;
  }
  get total() {
    return this.price * this.#qty;
  }
  static fromRow({ name, price, qty }) {
    return new Order(name, Number(price), Number(qty));
  }
}

for (const qty of [2, 0, 1.5]) {
  try {
    const order = Order.fromRow({ name: "Tea", price: 25, qty });
    console.log(qty, "->", order.total);
  } catch (error) {
    console.log(qty, "->", error.message);
  }
}


// * Q3
class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new TypeError("Shape is abstract");
    }
  }
  calculateArea() {
    throw new Error("calculateArea() must be overridden");
  }
}
class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  calculateArea() {
    return this.width * this.height;
  }
}
class Circle extends Shape {} 

console.log(new Rectangle(6, 4).calculateArea()); 
const circle = new Circle();                      
console.log("Circle created");
 console.log(circle.calculateArea());

//* Q4
const drinks = ["Tea", "Coffee", "Tea"];
const names = new Set(drinks);
const counts = new Map();
for (const drink of drinks) {
  counts.set(drink, (counts.get(drink) ?? 0) + 1);
}
console.log([...names]); 
for (const [name, count] of counts) {
  console.log(`${name} × ${count}`);
}
for (const key in counts) console.log("never printed", key);
for (const index in drinks) console.log(index); 


//* Q5
function* checks() {
  yield "Check price";
  yield "Check quantity";
}

const it = checks();
for (let i = 0; i < 3; i++) {
  const { value, done } = it.next();
  console.log(value, done);
}
console.log("same iterator:");
for (const step of it) console.log(step);      
console.log("fresh iterator:");
for (const step of checks()) console.log(step); 


//* Q7
function checkout(method, amount) {
  return method.pay(amount);
}
class Cash {
  pay(amount) {
    return `Paid ${amount} EGP in cash`;
  }
}
const wallet = {
  pay(amount) {
    return `Paid ${amount} EGP from wallet`;
  },
};
const bank = {
  transfer(amount) {
    return `Transferred ${amount} EGP`;
  },
};

console.log(checkout(new Cash(), 65));
console.log(checkout(wallet, 65));
try {
  checkout(bank, 65);
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}



