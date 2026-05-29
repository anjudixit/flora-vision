import express from "express";
import Order from "../models/Order.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

/* CREATE ORDER */
router.post("/", verifyToken, async (req, res) => {
  try {
    const { items, totalPrice, address, paymentId } = req.body;

    const order = await Order.create({
      userId: req.user.id,
      items,
      totalPrice,
      address,
      paymentId,
      status: "paid",
    });

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET ORDERS */
router.get("/", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;