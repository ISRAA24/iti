import { total } from "./pricing.js";

export default class Cart {
  #lines = new Map(); 

  add(name, price) {
    const qty = this.#lines.get(name)?.qty ?? 0;
    this.#lines.set(name, { price, qty: qty + 1 });
  }

  remove(name) {
    const line = this.#lines.get(name);
    if (line === undefined) return; // مش موجود: متعملش حاجة
    if (line.qty === 1) this.#lines.delete(name);
    else this.#lines.set(name, { price: line.price, qty: line.qty - 1 });
  }

  get lines() {
    return [...this.#lines].map(([name, { price, qty }]) => ({
      name,
      qty,
      amountEGP: price * qty,
    }));
  }

  get total() {
    return total(this.lines);
  }
}
