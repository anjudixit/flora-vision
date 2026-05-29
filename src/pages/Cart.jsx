import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        🛒 Your cart is empty
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border p-4 rounded-xl"
          >
            <img
              src={item.image}
              className="w-24 h-24 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="text-lg font-semibold">
                {item.name}
              </h2>

              <p className="text-green-700 font-bold">
                ₹{item.price}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 text-sm mt-2"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 p-4 border rounded-xl text-right">
        <h2 className="text-xl font-bold">
          Total: ₹{totalPrice}
        </h2>
      </div>
    </div>
  );
};

export default Cart;