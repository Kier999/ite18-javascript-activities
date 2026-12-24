// An early return ends the entire order if a prompt is cancelled or invalid.
function runOrder() {
    const menu = [
        { name: "Rice meal", price: 50 },
        { name: "Chicken meal", price: 80 },
        { name: "Juice", price: 20 }
    ];
    const quantities = [];

    const rawName = prompt("Enter customer name:");
    if (rawName === null) {
        showMessage("Order cancelled.");
        return;
    } else if (rawName.trim() === "") {
        showMessage("Error: Customer name cannot be blank.");
        return;
    }

    const rawCategory = prompt("Enter category (student, staff, or guest):");
    if (rawCategory === null) {
        showMessage("Order cancelled.");
        return;
    }

    const customer = {
        name: rawName.trim().toUpperCase(),
        category: rawCategory.trim().toLowerCase()
    };
    let rate = 0;

    // Normalize the category before choosing a discount.
    switch (customer.category) {
        case "student":
            rate = 0.10;
            break;
        case "staff":
            rate = 0.05;
            break;
        default:
            customer.category = "guest";
            rate = 0;
    }

    // Check cancellation and blank input before converting each quantity.
    for (let i = 0; i < menu.length; i++) {
        const item = menu[i];
        const raw = prompt("Quantity for " + item.name + " (0 to 10):");

        if (raw === null) {
            showMessage("Order cancelled.");
            return;
        } else if (raw.trim() === "") {
            showMessage("Error: Quantity cannot be blank.");
            return;
        }

        const quantity = Number(raw.trim());
        if (!Number.isFinite(quantity) ||
            !Number.isInteger(quantity) ||
            quantity < 0 || quantity > 10) {
            showMessage("Error: Quantity must be a whole number from 0 to 10.");
            return;
        } else {
            quantities.push(quantity);
        }
    }

    let subtotal = 0;
    const lines = [];

    // Calculate every item using the matching position in both arrays.
    for (let i = 0; i < menu.length; i++) {
        const lineTotal = menu[i].price * quantities[i];
        subtotal += lineTotal;
        lines.push(menu[i].name + ": " + quantities[i] +
            " x PHP " + menu[i].price.toFixed(2) +
            " = PHP " + lineTotal.toFixed(2));
    }

    if (subtotal === 0) {
        showMessage("No items ordered.");
    } else {
        const discount = subtotal * rate;
        const total = subtotal - discount;

        const receipt = [
            "CAMPUS CANTEEN RECEIPT",
            "Customer: " + customer.name,
            "Category: " + customer.category,
            "----------------------------",
            ...lines,
            "----------------------------",
            "Subtotal: PHP " + subtotal.toFixed(2),
            "Discount (" + (rate * 100).toFixed(0) +
                "%): PHP " + discount.toFixed(2),
            "Total: PHP " + total.toFixed(2)
        ].join("\n");

        // The same complete receipt is shown in both required places.
        showMessage(receipt);
    }
}

function showMessage(message) {
    console.log(message);
    alert(message);
}

runOrder();
