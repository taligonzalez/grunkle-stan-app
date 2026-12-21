const express = require("express");
const Quote = require('../models/quote.model.js');
const router = express.Router();
const { getQuote, createQuote, updateQuote, deleteQuote, getRandomQuote } = require('../controllers/quote.controller.js');


// Must come BEFORE any "/:id" route, or "random" will be treated as an id
router.get('/random', getRandomQuote);
router.get("/:id", getQuote);
router.post("/", createQuote);
router.put("/:id", updateQuote);
router.delete("/:id", deleteQuote);

module.exports = router;


module.exports = router;