let products = [
    {name: "Phone", price: 20000, category: "Electronics"},
    {name: "Laptop", price: 50000, category: "Electronics"},
    {name: "Shoes", price: 2000, category: "Fashion"},
    {name: "T-Shirt", price: 800, category: "Fashion"}
];

function displayProducts(list) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(product => {
        let item = document.createElement("div");
        item.className = "product-card-item";

        let title = document.createElement("h3");
        title.className = "product-title";
        title.textContent = product.name;

        let price = document.createElement("p");
        price.className = "product-price";
        price.textContent = "₹" + product.price.toLocaleString();

        let category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;

        item.appendChild(title);
        item.appendChild(price);
        item.appendChild(category);
        container.appendChild(item);
    });
}

function filterProducts() {
    let category = document.getElementById("categoryFilter").value;
    if (category === "All") {
        displayProducts(products);
    } else {
        let filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function sortProducts(order) {
    if (order === "low") {
        products.sort((a, b) => a.price - b.price);
    } else {
        products.sort((a, b) => b.price - a.price);
    }
    displayProducts(products);
}

displayProducts(products);