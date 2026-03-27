const authMiddleware = require("../middlewares/Auth.js");
const router = require("express").Router();

router.get("/", authMiddleware, (req, res) => {

  console.log("Authenticated user:", req.user);
  res.json([
    {
      name: "Mobile Phone",
      price: 15000,
    },
    {
      name: "Laptop",
      price: 50000,
    }
  ]);
});

module.exports = router;