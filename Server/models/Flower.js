const mongoose = require("mongoose");

const flowerSchema = new mongoose.Schema(
{
  name: String,
  category: String,
  price: Number,
  image: String,
  description: String,
  stock: Number
},
{
  timestamps: true
}
);

module.exports = mongoose.model("Flower", flowerSchema);