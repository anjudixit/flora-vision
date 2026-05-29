import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const Checkout = () => {
  const { cart, totalPrice } = useCart();
  // const { addOrder } = useOrders();
  // const { token } = useAuth();

  const navigate = useNavigate();
  const hasItems = cart.length > 0;
  const itemTotal = (item) => {
    const price = Number(String(item.price ?? "").replace(/[^\d.]/g, "")) || 0;
    const quantity = Number(item.quantity) || 0;
    return price * quantity;
  };

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = async () => {
    try {
      // 🛒 CART CHECK
      if (!cart || cart.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      // 🧾 FORM CHECK
      if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
        toast.error("Please fill required fields");
        return;
      }

      // Store address for backend order creation after Razorpay verification
      localStorage.setItem("checkout_address", JSON.stringify(form));

      // Update local order context only after payment success (Payment page handles cart clear)
      toast.success("Proceed to payment");
      navigate("/payment");
    } catch (error) {
      console.log(error);
      toast.error("Unable to proceed to payment.");
    }
  };

  if (!hasItems) {
    return (
      <div className="max-w-2xl mx-auto p-10 text-center">
        <h1 className="text-3xl font-bold text-[#1B4332]">Your cart is empty</h1>
        <p className="mt-3 text-gray-500">
          Add plants to your cart before checking out.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-[#499573] text-white px-6 py-2 rounded-lg hover:bg-green-800"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">

      {/* LEFT FORM */}
      <div className="border p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">
          Delivery Details
        </h2>

        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange}
          className="w-full border p-2 mb-3 rounded" />

        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange}
          className="w-full border p-2 mb-3 rounded" />

        <textarea name="address" placeholder="Address" value={form.address} onChange={handleChange}
          className="w-full border p-2 mb-3 rounded" />

        <input name="city" placeholder="City" value={form.city} onChange={handleChange}
          className="w-full border p-2 mb-3 rounded" />

        <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange}
          className="w-full border p-2 mb-3 rounded" />
      </div>

      {/* RIGHT SUMMARY */}
      <div className="border p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">
          Order Summary
        </h2>

        <div className="space-y-3 max-h-60 overflow-y-auto">
          {cart.map((item, index) => (
            <div key={`${item.name}-${index}`} className="flex justify-between text-sm">
              <span>{item.name} × {item.quantity}</span>
              <span>₹{itemTotal(item)}</span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>

        <button
          onClick={handleOrder}
          className="w-full mt-5 bg-[#499573] text-white py-2 rounded-lg hover:bg-green-800"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Checkout;
