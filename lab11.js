const express = require('express');
const mongoose = require('mongoose');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/shop00');

const productSchema = new mongoose.Schema({
    name: String,
    price: Number
});

const Product = mongoose.model('Product', productSchema);

async function insertdata() {
    await Product.insertMany([
        { name: 'Laptoppppppp', price: 50000 },
        { name: 'Mobile', price: 20000 }
    ]);

    console.log('Products Inserted');
}

app.get('/products', async (req, res) => {
    const data = await Product.find();
    res.json(data);
});

mongoose.connection.once('open', async () => {
    await insertdata();

    app.listen(3000, () => {
        console.log('Server running on port 3000');
    });
});