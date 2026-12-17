import { useEffect, useState } from "react";
import { getMyOrders } from "../services/api";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError("Could not load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="page-section text-center">
        <p>Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-section text-center">
        <p className="form-error">{error}</p>
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="page-intro compact">
        <span className="eyebrow">YOUR TASTEHUB</span>
        <h1>
          My Orders<span>.</span>
        </h1>
        <p>Track your previous orders.</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center">
          <h2>No orders yet</h2>
          <p className="muted">Your orders will appear here.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="summary" key={order.id}>
              <div className="flex justify-between items-center mb-4">
                <h2>Order #{order.id}</h2>
                <span className="eyebrow">{order.status}</span>
              </div>

              <p className="muted mb-3">
                {new Date(order.createdAt).toLocaleString()}
              </p>

              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between gap-4 py-2">
                  <span>
                    {item.productName} × {item.quantity}
                  </span>
                  <b>{(item.unitPrice * item.quantity).toFixed(2)} EGP</b>
                </div>
              ))}

              <hr className="my-4" />

              <div className="flex justify-between">
                <strong>Total</strong>
                <strong>{order.total.toFixed(2)} EGP</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
