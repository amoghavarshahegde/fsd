const express = require("express");

const app = express();

app.use(express.json());



// Product data
let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }
];

// 1. GET all products
app.get("/products", (req, res) => {
    res.json(products);
});

// 2. POST new product
app.post('/products', (req, res) => {
    products.push(req.body);
    res.send('Product Added');
});

// 3. GET product by ID
app.get("/products/:id", (req, res) => {
    let product = products.find(p => p.id == req.params.id);

    if (product)
        res.json(product);
    else
        res.send("Product not found");
});

// 4. UPDATE product
app.put("/products/:id", (req, res) => {
    let product = products.find(p => p.id == req.params.id);

    if (product) {
        product.name = req.body.name;
        product.price = req.body.price;

        res.json(product);
    } else {
        res.send("Product not found");
    }
});

// 5. DELETE product
app.delete("/products/:id", (req, res) => {
    products = products.filter(p => p.id != req.params.id);

    res.send("Product deleted");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});