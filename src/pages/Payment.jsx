import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/api";

const Payment = () => {
  const { cart, totalPrice, setCart } = useCart();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login again to continue payment.");
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);

    try {
      // 1. Create Razorpay order (NOW AUTHENTICATED)
      const { data: order } = await api.post(
        "/payment/create-order",
        { amount: totalPrice }
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        order_id: order.id,

        handler: async function (response) {
          try {
            // 2. Verify payment (NOW AUTHENTICATED)
            const verifyRes = await api.post(
              "/payment/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,

                items: cart,
                total: totalPrice,
                address: JSON.parse(
                  localStorage.getItem("checkout_address") || "null"
                ),
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`
                }
              }
            );
            console.log(response);

            if (verifyRes.data.success) {
              setCart([]);
              localStorage.removeItem("cart");

              navigate("/success", { replace: true });
            }
          } catch (err) {
            console.log("Verification failed:", err);
            const msg =
              err?.response?.data?.message ||
              err?.message ||
              "Payment verification failed";
            alert(msg);
          }
        },

        prefill: {
          name: "Customer",
          email: "test@gmail.com",
          contact: "9999999999",
        },

        theme: {
          color: "#2F6E52",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log("Payment error:", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Payment failed";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4">Payment</h2>

      <h1 className="text-3xl font-bold text-green-600 mb-5">
        ₹{totalPrice}
      </h1>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded-lg"
      >
        {loading ? "Opening Payment..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Payment;