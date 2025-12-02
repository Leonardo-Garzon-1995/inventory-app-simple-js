let inventory = [
    {
        name: "shoes",
        quantity: 3
    },
    {
        name: "pants",
        quantity: 3
    },
    {
        name: "socks",
        quantity: 3
    },
    {
        name: "shirts",
        quantity: 3
    }

]

function findProductIndex(name) {
    let productIndex = inventory.findIndex(item => item.name === name)

    return productIndex
}

function addProduct(product) {

    let found = false;

    for (let item of inventory) {
        if (item.name === product.name) { 
            item.quantity += product.quantity; 
            console.log(`${item.name} quantity updated`);
            found = true;
            break;
        }
    }

    if (!found) { 
        inventory.push(product);
        console.log(product.name + " added to inventory");
    }
}

function removeProduct(name, quantity) {
    let found = false;

    for (let i = 0; i < inventory.length; i++) {
        let item = inventory[i];

        if (item.name === name) {
            found = true;

            if (item.quantity < quantity) {
                console.log(`Not enough ${item.name} available, remaining pieces: ${item.quantity}`);
                return; 
            }

            item.quantity -= quantity;

            if (item.quantity === 0) {
                inventory.splice(i, 1); 
                console.log(`${item.name} removed from inventory`);
            } else {
                console.log(`Remaining ${item.name} pieces: ${item.quantity}`);
            }
            return;
        }
    }

    if (!found) {
        console.log(`${name} not found`);
    }
}

function showInventory() {
    console.log("Inventory:");
    for (let item of inventory) {
        console.log(`${item.name}: ${item.quantity}`);
    }
}

