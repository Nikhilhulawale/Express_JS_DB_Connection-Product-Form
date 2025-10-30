const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  productId: { type: String, required: true },
  productPrice: { type: Number, required: true },
  productCategory: { type: String, required: true },
  productDate: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
