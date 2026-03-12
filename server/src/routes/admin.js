const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const Product = require("../models/Product");

// Middleware de autenticación y verificación de admin
router.use(auth);
router.use(isAdmin);

// POST - Crear producto (solo admin)
router.post(
  "/products",
  upload.single("imagen"),
  async (req, res) => {
    try {
      console.log("ADMIN BODY:", req.body);

      const product = await Product.create({
        nombre: req.body.nombre,
        precio: req.body.precio,
        categoria: req.body.categoria,
        descripcion: req.body.descripcion,
        stock: req.body.stock,
        estado: req.body.estado || "activo",
        imagen: req.file.path,
      });

      res.status(201).json(product);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error al crear producto" });
    }
  }
);

module.exports = router;
