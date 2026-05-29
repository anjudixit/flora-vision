import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
  totalPrice: Number,
  address: Object,
  paymentId: String,
  status: { type: String, default: "paid" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);
