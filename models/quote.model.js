const mongoose = require('mongoose')

const QuoteSchema = mongoose.Schema(
    {
        source: {
            type: String,
            required: true
        },

        stanQuote: {
            type: String,
            required: true
        }
    }
);

const Quote = mongoose.model("Quote", QuoteSchema);

module.exports = Quote;