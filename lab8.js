const express = require("express");

const app = express();

// Root endpoint
app.get("/", (req, res) => {
    res.send("Hello, Express!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

//localhost:3000 here output well come
//npm init -y
//npm install express
//write the code
//then run the command node lab8.js