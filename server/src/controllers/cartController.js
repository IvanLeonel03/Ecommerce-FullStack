const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.uid })
      .populate("items.product");
    
    if (!cart) {
      // Crear carrito vacío si no existe
      cart = await Cart.create({ user: req.user.uid, items: [] });
    }
    
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al obtener el carrito" });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // Verificar que el producto existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    
    let cart = await Cart.findOne({ user: req.user.uid });
    
    if (!cart) {
      // Crear carrito si no existe
      cart = await Cart.create({
        user: req.user.uid,
        items: [{ product: productId, quantity }]
      });
    } else {
      // Verificar si el producto ya está en el carrito
      const existingItem = cart.items.find(
        item => item.product.toString() === productId
      );
      
      if (existingItem) {
        // Actualizar cantidad
        existingItem.quantity += quantity;
      } else {
        // Agregar nuevo producto
        cart.items.push({ product: productId, quantity });
      }
      
      await cart.save();
    }
    
    res.json({ message: "Producto agregado al carrito", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al agregar al carrito" });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    
    const cart = await Cart.findOne({ user: req.user.uid });
    
    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }
    
    // Filtrar para eliminar el producto
    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );
    
    await cart.save();
    
    res.json({ message: "Producto eliminado del carrito", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al eliminar del carrito" });
  }
};

const updateQuantity = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    
    if (quantity < 1) {
      return res.status(400).json({ message: "La cantidad debe ser al menos 1" });
    }
    
    const cart = await Cart.findOne({ user: req.user.uid });
    
    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }
    
    const item = cart.items.find(
      item => item.product.toString() === productId
    );
    
    if (!item) {
      return res.status(404).json({ message: "Producto no encontrado en el carrito" });
    }
    
    item.quantity = quantity;
    await cart.save();
    
    res.json({ message: "Cantidad actualizada", cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al actualizar cantidad" });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity
};
