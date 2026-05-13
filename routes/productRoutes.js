const express = require("express");
const Product = require("../model/productModel");
const {
  createPost,
  deletePost,
  getAllProducts,
  updateProduct,
} = require("../controller/productController");

const router = express.Router();

router.post("/", createPost);
router.get("/", getAllProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deletePost);

module.exports = router;
