const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const connectDB = require("./config/connection");
const Product = require("./model/productSchema");

const app = express();
// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes

// Home - registration form
app.get("/", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    res.render("registration", { today });
  } catch (error) {
    console.error("Error rendering form:", error);
    res.status(500).send("Server error");
  }
});

// Save - create product
app.post("/save", async (req, res) => {
  try {
    const { productName, productId, productPrice, productCategory, productDate } = req.body;
    const newProduct = new Product({
      productName,
      productId,
      productPrice,
      productCategory,
      productDate,
    });
    await newProduct.save();
    console.log("Product saved:", newProduct);
    res.render("success", { productName, productDate });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).send("Error saving product");
  }
});

// List all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("list", { products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send("Error fetching products");
  }
});

// Edit form
app.get("/edit/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findById(id);
    if (!product) return res.status(404).send("Product not found");
    res.render("edit", { product });
  } catch (error) {
    console.error("Error loading edit page:", error);
    res.status(500).send("Server error");
  }
});

// Update product
app.post("/edit/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { productName, productId, productPrice, productCategory, productDate } = req.body;
    const updated = await Product.findByIdAndUpdate(id, {
      productName,
      productId,
      productPrice,
      productCategory,
      productDate,
    }, { new: true });
    if (!updated) return res.status(404).send("Product not found");
    res.redirect("/products");
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).send("Error updating product");
  }
});

// Delete product
app.post("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).send("Product not found");
    res.redirect("/products");
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).send("Error deleting product");
  }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
