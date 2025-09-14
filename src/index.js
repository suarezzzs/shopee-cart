import * as cartService from "./services/cart.js";
import creatItem from "./services/item.js";


const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

const item1 =  await creatItem("hotwheels Ferrari", 20.99, 1);
const item2 = await creatItem("hotwheels lamborghini", 39.99, 3);

await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)
await cartService.displayCart(myCart);

await cartService.removeItem(myCart, 1);

// await cartService.deleteItem(myCart, item1.name);
// await cartService.deleteItem(myCart, item2.name);

console.log("Shopee Cart Total Is: ")
await cartService.calculateTotal(myCart);
// await cartService.calculateTotal(myWhishList);
// console.log(item2.subtotal());
