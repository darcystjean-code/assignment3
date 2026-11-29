const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    title: String,
    description: String,
    date: Date
});

module.exports = mongoose.model('Item', itemSchema);