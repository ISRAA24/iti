// //*task1
// function order() {
//   console.log("A");
//   setTimeout(setTimeout(() => console.log("B"),0));
//   setTimeout(() => console.log("E"), 100);
// //   function blockFor(ms) {
// //     const end = performance.now() + ms;
// //     while (performance.now() < end) {}
// //   }

// //   blockFor(100);
//   console.log("C");
// }
// order();
// console.log("D");

// //*task2
// function readPrice(name, done) {
//   setTimeout(() => {
//     if (name !== "Tea") return done(new Error("Sold out"));
//     done(null, 25);
//   }, 100);
// } 

// function display(error, price) {
//   if (error) return console.log(error.message);
//   console.log("Price", price);
// };

// readPrice("Tea", display);
// readPrice("Mint", display);
// //*task 3

// function calculate(price, quantity, done) {
//   setTimeout(() => {
//     if (quantity < 1) return done(new RangeError("Invalid quantity"));
//     done(null, price * quantity);
//   }, 50);
// }

// function saveReceipt(amount, done) {
//   console.log("Saving receipt..."); 
//   setTimeout(() => done(null, "C-101"), 50);
// }

// // readPrice("Tea", (error, price) => {
// //  if (error) return console.log(error.message);
// //  calculate(price, 2, (error, amount) => {
// //  if (error) return console.log(error.message);
// //  saveReceipt(amount, (error, id) => {
// //  if (error) return console.log(error.message);
// //  console.log(id, amount); 
// //  });
// //  });
// // });

// //? refactor

// function orderNamed(name) {
//   let total;
//  function onAmount(error, amount) {
//     if (error) return finish(error);
//     total = amount;
//     saveReceipt(amount, finish);
//   }

//   function onPrice(error, price) {
//     if (error) return finish(error);
//     calculate(price, 2, onAmount);
//   }
//    function finish(error, id) {
//     if (error) return console.log(error.message);
//     console.log(id, total);
//   }

//   readPrice(name, onPrice);
// }
// orderNamed("Mint");
// // orderNamed("Tea");

// //*task4
// function priceFor(name) {
//     return new Promise((resolve , reject) =>{
//         readPrice(name,(error,price)=>{
//             if(error) return reject(error);
//             resolve(price);
//         })
//     } )};
// function order(name) {
//     return priceFor(name)
//     .then(price => price * 2)
//     .then(total => console.log(total))
//     .catch(error => console.log(error.message))
//     .finally(() => console.log("clean up"))
    
// }
// order("Tea").then(() => order("Mint"));

//*task 5
async function brew(name, ms) {
  await new Promise(resolve => setTimeout(resolve, ms));
  console.log("Ready", name);
  return name;
}
async function serveSequential() {
  const names = [];
  for (const [name, ms] of [["Tea", 150], ["Coffee", 30]]) {
    names.push(await brew(name, ms));
  }
  console.log("Served", names);
}
async function serveConcurrent() {
  const jobs = [["Tea", 150], ["Coffee", 30]]
    .map(([name, ms]) => brew(name, ms));
  const names = await Promise.all(jobs);
  console.log("Served", names);
}
function serveForEach() {
  [["Tea", 150], ["Coffee", 30]].forEach(async ([name, ms]) => {
    await brew(name, ms);
  });
  console.log("All ready");
}

  // serveSequential();
  // serveConcurrent();
  serveForEach();
