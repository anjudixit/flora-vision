import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FiPackage,
  FiShoppingBag,
  FiDollarSign,
  FiHome,
  FiTruck,
} from "react-icons/fi";
import api from "../api/api";

const Profile = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/payment/orders");
        setOrders(res.data.orders || []);
      } catch (err) {
        console.log("Error loading orders:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchOrders();
  }, [token]);

  const totalSpent = orders.reduce(
    (sum, order) =>
      sum + (order.totalPrice || order.total || 0),
    0
  );

  const totalPlants = orders.reduce(
    (sum, order) =>
      sum +
      (order.items?.reduce(
        (acc, item) => acc + item.quantity,
        0
      ) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-linear-to-b from-[#F5FFF8] to-[#EAFBF1] px-4 md:px-8 py-10">
      {/* HERO */}
      <div className="max-w-6xl mx-auto bg-linear-to-r from-[#1B4332] to-[#2F6E52] rounded-[30px] p-8 shadow-2xl text-white relative overflow-hidden">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Profile */}
          <div className="flex items-center gap-5">
            <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold border border-white/30">
              {user?.name?.charAt(0) || "🌿"}
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Welcome, {user?.name || "Plant Lover"} 🌿
              </h1>

              <p className="text-[#D8F3DC] mt-2 italic">
                Manage your plants, orders & green journey
              </p>

              <p className="text-sm text-green-100 mt-1">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Home Button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-white text-[#1B4332] px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            <FiHome />
            Home
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
            <FiShoppingBag className="text-3xl mb-3" />

            <h2 className="text-3xl font-bold">
              {orders.length}
            </h2>

            <p className="text-green-100">
              Total Orders
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
            <FiDollarSign className="text-3xl mb-3" />

            <h2 className="text-3xl font-bold">
              ₹{totalSpent}
            </h2>

            <p className="text-green-100">
              Total Spent
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition">
            <FiPackage className="text-3xl mb-3" />

            <h2 className="text-3xl font-bold">
              {totalPlants}
            </h2>

            <p className="text-green-100">
              Plants Purchased
            </p>
          </div>
        </div>
      </div>

      {/* ORDERS */}
      <div className="max-w-6xl mx-auto mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-[#1B4332]">
            Your Orders
          </h2>

          <button
            onClick={() => navigate("/orders")}
            className="bg-[#2F6E52] text-white px-5 py-2 rounded-xl hover:bg-[#1B4332] transition"
          >
            View All Orders
          </button>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md p-10 text-center">
            <div className="text-6xl mb-4">
              🌱
            </div>

            <h3 className="text-2xl font-semibold text-[#1B4332]">
              No Orders Yet
            </h3>

            <p className="text-gray-500 mt-2">
              Start your green journey today.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-5 bg-[#2F6E52] text-white px-6 py-3 rounded-xl hover:bg-[#1B4332]"
            >
              Shop Plants
            </button>
          </div>
        ) : (
          <div className="grid gap-5">
            {orders.slice(0, 3).map((order, index) => (
              <div
                key={order.order_id || index}
                className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition border border-[#E6F4EA]"
              >
                {/* Top */}
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">
                      Order ID
                    </p>

                    <h3 className="font-bold text-lg text-[#1B4332]">
                      {order.order_id}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(
                        order.createdAt
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      Total
                    </p>

                    <h3 className="font-bold text-2xl text-[#2F6E52]">
                      ₹{order.totalPrice}
                    </h3>

                    <span className="inline-block mt-2 bg-[#D8F3DC] text-[#1B4332] px-4 py-1 rounded-full text-sm">
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-5">
                  <h4 className="font-semibold mb-3 text-[#1B4332]">
                    Purchased Plants
                  </h4>

                  <div className="space-y-3">
                    {order.items?.slice(0, 2).map(
                      (item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-4 bg-[#F5FFF8] p-3 rounded-xl"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover"
                          />

                          <div className="flex-1">
                            <h5 className="font-semibold">
                              {item.name}
                            </h5>

                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="font-bold text-[#2F6E52]">
                            ₹{item.price}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() =>
                      navigate("/orders")
                    }
                    className="flex items-center gap-2 bg-[#2F6E52] text-white px-5 py-2 rounded-xl hover:bg-[#1B4332]"
                  >
                    <FiTruck />
                    Track Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;