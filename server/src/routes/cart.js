const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const cartController = require("../controllers/cartController");

// TODAS las rutas protegidas
router.use(auth);

router.get("/", cartController.getCart);
router.post("/", cartController.addToCart);
router.put("/:productId", cartController.updateQuantity);
router.delete("/:productId", cartController.removeFromCart);

module.exports = router;
