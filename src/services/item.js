async function creatItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity, //arrow function
    }
}

export default creatItem;