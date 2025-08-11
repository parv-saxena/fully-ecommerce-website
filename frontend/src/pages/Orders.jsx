import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.post(
          "http://localhost:4000/api/order/userorders",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.success) {
          setOrders(data.orders);
          console.log("Orders Data:", data.orders); // check structure
        } else {
          toast.error(data.message || "Failed to fetch orders");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error fetching orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Image</th>
              <th>Items</th>
              <th>Amount</th>
              <th>Address</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>
                  {order.items.length > 0 ? (
                    order.items.map((item, i) => (
                      <img
                        key={i}
                        src={`${backendUrl}/${item.image}`} // backend URL + path
                        alt={item.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          marginRight: "5px",
                        }}
                      />
                    ))
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  {order.items.length > 0
                    ? order.items.map((item, i) => (
                        <div key={i}>
                          {item.name} × {item.quantity}
                        </div>
                      ))
                    : "No items"}
                </td>
                <td>₹{order.amount}</td>
                <td>
                  {order.address.street}, {order.address.city},{" "}
                  {order.address.state} - {order.address.zipcode}
                </td>
                <td>{order.status || "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyOrders;
