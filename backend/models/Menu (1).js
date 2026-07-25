const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
  available: { type: Boolean, default: true },
});

module.exports = mongoose.model("Menu", menuSchema);