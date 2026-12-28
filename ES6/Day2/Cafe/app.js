
import Cart from "./cart.js";

const cart = new Cart();
const list = document.querySelector("#lines");
const bill = document.querySelector("#bill");
const results = document.querySelector("#results");

function render() {
  list.replaceChildren(
    ...cart.lines.map(({ name, qty, amountEGP }) => {
      const item = document.createElement("li");
      item.textContent = `${name} × ${qty} = ${amountEGP} EGP`;
      return item;
    })
  );
  bill.textContent = cart.total;
}

for (const button of document.querySelectorAll("[data-action]")) {
  button.onclick = () => {
    const { action, name, price } = button.dataset;
    if (action === "add") cart.add(name, Number(price));
    else cart.remove(name);
    render();
  };
}

document.querySelector("#checks").onclick = () => {
  const first = new Cart();
  const second = new Cart();
  const lines = [];
  const check = (label, actual, expected) =>
    lines.push(`${actual === expected ? "PASS" : "FAIL"}: ${label} (${actual})`);

  first.add("Tea", 25);
  first.add("Tea", 25);
  first.add("Coffee", 40);
  check("Tea x2 + Coffee = 90", first.total, 90);

  first.remove("Tea");
  check("Remove one Tea = 65", first.total, 65);

  second.add("Coffee", 40);
  second.remove("Tea"); 
  check("Second cart total = 40", second.total, 40);
  check("First cart unchanged = 65", first.total, 65);

  results.textContent = lines.join("\n");
};

render();