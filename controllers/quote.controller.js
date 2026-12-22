const Quote = require('../models/quote.model.js');

const getQuote = async (req, res) => {
    try {
        const quote = await Quote.findOne({ id: Number(req.params.id) });
        if (!quote) return res.status(404).json({ message: "Quote not found" });
        res.status(200).json(quote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const createQuote = async (req, res) => {
    try {
        const quote = await Quote.create(req.body);
        res.status(200).json({quote});
    }
    catch (error){
        res.status(500).json({message: error.message});
    }
}

const updateQuote = async (req, res) => {
    try {
        const { id } = req.params;
        const quote = await Quote.findByIdAndUpdate(id, req.body);

        if(!quote) return res.status(404).json({message: "Quote not found!!"});

        const updatedQuote = await Quote.findById(id);
        res.status(200).json(updatedQuote);
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
}

const deleteQuote = async (req, res) => {
    try {
        const { id } = req.params;
        const quote = await Quote.findByIdAndDelete(id);
        
        if(!quote) return res.status(404).json({message: "Quote not found!"});

        res.status(200).json({message: "Quote deleted!"})
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
}

const getRandomQuote = async (req, res) => {
    try {
        const [quote] = await Quote.aggregate([{ $sample: { size: 1 } }]);

        if (!quote) return res.status(404).json({ message: "No quotes found" });
        
        res.status(200).json(quote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = {getQuote, createQuote, updateQuote, deleteQuote, getRandomQuote};