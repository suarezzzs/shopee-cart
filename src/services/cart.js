
async function addItem(userCart, item){
    userCart.push(item);
}

async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item)=> total + item.subtotal(), 0);
    console.log(result);
    console.log(`\n💰 Total: ${result.toFixed(2)}`);
}

async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
        console.log(`\n✅ Item "${name}" removido com sucesso.`);
    } else {
        console.log(`\n❌ Item "${name}" não encontrado.`);
    }
}

async function displayCart(userCart) {
    console.log("\n🛒 Carrinho Shopee:");
    userCart.forEach((item, index) => {
        console.log(`${index}: ${item.name} - R$${item.price.toFixed(2)} - Qtd: ${item.quantity} | Subtotal: R$${item.subtotal().toFixed(2)}`);
    });
}

async function removeItem(userCart, indexFound) {
    if (indexFound === -1) {
        console.log("Item não encontrado no carrinho.");
        return; // Sai da função se o item não existe
    }

    // 1. Diminuir a quantidade se for maior que 1
    if (userCart[indexFound].quantity > 1) {
        console.log(`Quantidade do item ${userCart[indexFound].name} diminuída para ${userCart[indexFound].quantity - 1}.`);
        userCart[indexFound].quantity--;
    } 
    // 2. Remover o item se a quantidade for 1
    else if (userCart[indexFound].quantity === 1) { // <-- Correção: use '==='
        console.log(`Item ${userCart[indexFound].name} removido do carrinho.`);
        userCart.splice(indexFound, 1);
    }
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}