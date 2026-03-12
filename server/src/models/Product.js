const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
    },
    categoria: {
      type: String,
      required: true,
      enum: ["LAVA AUTOS", "PLASTICOS RENOVADOS", "PERFUMES"],
    },
    descripcion: {
      type: String,
      default: "",
    },
    imagen: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    estado: {
      type: String,
      enum: ["activo", "pausado"],
      default: "activo",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
