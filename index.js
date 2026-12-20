require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const Quote = require('./models/quote.model.js');
const quoteRoute = require('./routes/quote.route.js')

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended: false})); // form url encoding

// routes
app.use("/api/quotes", quoteRoute);

app.get('/', (req, res) => {
    res.send("hello world- grunkle stan");
});

mongoose.connect(`mongodb+srv://${process.env.USER_NAME}:${process.env.PASSWORD}@grunkle-stan-backend.udt189e.mongodb.net/grunkle-stan-api`)
.then(() => {
    console.log("database connected!!");
    app.listen(3000, () => {
        console.log('server is running on port 3000  -grunkle stan');
    });
})
.catch(() => {
    console.log("database not connected!", error.message);
})