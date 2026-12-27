const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function main() {

    try {
        // Connect to MongoDB
        await client.connect();

        console.log("MongoDB Connected");

        // Select database
        const db = client.db("shop1");

        // Select collection
        const collection = db.collection("products");

        // 1. INSERT
        await collection.insertOne({
            name: "Laptop",
            price: 50000
        });

        console.log("Data Inserted");

        // 2. FIND
        const data = await collection.find({}).toArray();

        console.log("Products:", data);

        // 3. UPDATE
        await collection.updateOne(
            { name: "Laptop" },
            { $set: { price: 55000 } }
        );

        console.log("Data Updated");

        // 4. DELETE
        await collection.deleteOne({
            name: "Laptop"
        });

        console.log("Data Deleted");

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

main();