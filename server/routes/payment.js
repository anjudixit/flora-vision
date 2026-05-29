import express from "express";
import crypto from "crypto";
import { razorpay } from "../utils/razorpay.js";
import Order from "../models/Order.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: Number(amount) * 100,
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to create order" });
  }
});

router.post("/verify-payment", verifyToken, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
      total,
      address,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing payment fields",
      });
    }

router.get("/orders", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    console.log("Mongo Orders:", orders);

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
});

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    console.log("BODY:", body);
    console.log("SIGNATURE FROM FRONTEND:", razorpay_signature);

    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!razorpayKeySecret) {
      return res.status(500).json({
        success: false,
        message: "RAZORPAY_KEY_SECRET is not set on server (add it to server/.env and restart) ",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", razorpayKeySecret)
      .update(body)
      .digest("hex");

    console.log("EXPECTED:", expectedSignature);

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Signature mismatch",
      });
    }

    const order = await Order.create({
      userId: req.user.id,
      items,
      total,
      totalPrice: total,
      address,
      paymentId: razorpay_payment_id,
      status: "paid",
    });

    return res.json({
      success: true,
      message: "Payment verified",
      order,
    });
  } catch (error) {
    console.log("VERIFY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
