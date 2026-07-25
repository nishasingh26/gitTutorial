const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  table: Number,

  items: [
    {
      name: String,
      qty: Number,
      price: Number,
    },
  ],

  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model("Order", orderSchema);