import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/payment/orders");
        setOrders(res.data.orders || []);
      } catch (err) {
        console.log(err.response?.data || err.message);
      }
    };

    fetchOrders();
  }, []);

  const trackOrder = (order) => {
    setSelectedOrder(order);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          My Orders
        </h1>

        <button
          onClick={() => navigate("/")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Go to Home
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="text-center">
          <p className="text-lg mb-4">
            No orders yet
          </p>

          <button
            onClick={() => navigate("/")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Shop Plants
          </button>
        </div>
      ) : (
        orders.map((order, index) => (
          <div
            key={order.order_id || index}
            className="border rounded-xl p-5 mb-5 shadow-sm bg-white"
          >
            {/* Order Details */}
            <div className="border-b pb-3 mb-4">
              <p className="font-semibold text-lg">
                Order ID: {order.order_id}
              </p>

              <p>
                Payment ID: {order.paymentId}
              </p>

              <p className="font-medium text-green-700">
                Total: ₹{order.totalPrice}
              </p>

              <p>
                Status: {order.status}
              </p>

              <p className="text-gray-500 text-sm">
                Date:{" "}
                {new Date(
                  order.createdAt
                ).toLocaleString()}
              </p>
            </div>

            {/* Purchased Plants */}
            <div>
              <h3 className="font-semibold text-lg mb-3">
                Purchased Plants
              </h3>

              {order.items?.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border rounded-lg p-3 mb-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h4 className="font-semibold">
                      {item.name}
                    </h4>

                    <p>
                      ₹{item.price}
                    </p>

                    <p>
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  trackOrder(order)
                }
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Track Order
              </button>

            </div>
          </div>
        ))
      )}

      {/* Tracking Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              Order Tracking
            </h2>

            <p>
              <strong>Order ID:</strong>{" "}
              {selectedOrder.order_id}
            </p>

            <p className="mt-2 text-green-600 font-medium">
              🚚 Your order is on the way
            </p>

            <div className="mt-4 space-y-2 text-gray-700">
              <p>✅ Order Confirmed</p>
              <p>✅ Packed</p>
              <p>🚚 Out for Delivery</p>
              <p>📦 Expected Delivery: 2-4 Days</p>
            </div>

            <button
              onClick={() =>
                setSelectedOrder(null)
              }
              className="mt-5 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-700 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;