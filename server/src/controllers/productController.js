const Product = require("../models/Product");

exports.getProducts = async (req, res) => {
  try {
    // Siempre devolver todos los productos (el frontend filtra según necesidad)
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image required" });
    }

    const product = await Product.create({
      nombre: req.body.nombre,
      precio: Number(req.body.precio),
      categoria: req.body.categoria,
      descripcion: req.body.descripcion || "",
      stock: Number(req.body.stock),
      estado: req.body.estado || "activo",
      imagen: req.file.path.replace(/\\/g, "/"),
    });

    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const data = { ...req.body };

    // Convertir campos numéricos
    if (data.precio) data.precio = Number(data.precio);
    if (data.stock) data.stock = Number(data.stock);

    if (req.file) {
      data.imagen = req.file.path.replace(/\\/g, "/");
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
