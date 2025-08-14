import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("gg_orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div className="container bg-[#f0deb3] min-h-screen px-6 py-10">
      <h1 className="font-display text-3xl mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <p className="text-gray-600">You haven’t placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow border"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg">Order #{orders.length - index}</h2>
                <span className="text-sm text-gray-500">
                  {new Date(order.date).toLocaleString()}
                </span>
              </div>
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.imglink}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-yellow-600">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between items-center font-bold text-lg">
                <span>Total:</span>
                <span className="text-yellow-600">
                  ₹{order.total.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
