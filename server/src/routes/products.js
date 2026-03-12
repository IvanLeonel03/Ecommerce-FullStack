const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const auth = require("../middleware/auth");

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// GET - Público (todos pueden ver productos activos)
router.get("/", getProducts);
router.get("/:id", getProductById);

// POST, PUT, DELETE - Solo admins autenticados
router.post("/", auth, upload.single("imagen"), createProduct);
router.put("/:id", auth, upload.single("imagen"), updateProduct);
router.delete("/:id", auth, deleteProduct);

module.exports = router;
