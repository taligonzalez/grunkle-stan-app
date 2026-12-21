const mongoose = require('mongoose')

const QuoteSchema = mongoose.Schema(
    {
        id: { 
            type: Number, 
            unique: true, 
            required: true 
        },
        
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