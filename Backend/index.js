require("dotenv").config();
require("./models/db.js");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.js");
const productRoutes = require("./routes/products.js");
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/auth", authRoutes);
app.use("/products", productRoutes);