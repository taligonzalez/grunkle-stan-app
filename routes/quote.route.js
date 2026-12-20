const express = require("express");
const Quote = require('../models/quote.model.js');
const router = express.Router();
const { getQuote, createQuote, updateQuote, deleteQuote } = require('../controllers/quote.controller.js');


router.get("/:id", getQuote);
router.post("/", createQuote);
router.put("/:id", updateQuote);
router.delete("/:id", deleteQuote);


module.exports = router;