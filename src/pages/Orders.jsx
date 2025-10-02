import React, { useEffect, useState } from 'react';
import { useFirebase } from '../context/Firebase';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!firebase.user) return;

      try {
        // ✅ Query orders by logged-in buyer email
        const q = query(
          collection(firebase.firestore, 'orders'),
          where('buyerEmail', '==', firebase.user.email)
        );
        const snapshot = await getDocs(q);

        const ordersList = snapshot.docs.map((doc) => ({
          id: doc.id, // Firestore doc id (order id, not book id)
          ...doc.data(),
        }));

        setOrders(ordersList);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      }
    };

    fetchOrders();
  }, [firebase.user, firebase.firestore]);

  if (!firebase.user) {
    return <p className="text-center mt-5">Please log in to view your orders.</p>;
  }

  if (orders.length === 0) {
    return <p className="text-center mt-5">No orders found.</p>;
  }

  return (
    <div className="container mt-5">
      <h2>Your Orders</h2>
      <div className="d-flex flex-wrap gap-3 mt-3">
        {orders.map((order) => (
          <Card
            key={order.id}
            style={{ width: '18rem', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
          >
            <Card.Img
              variant="top"
              src={order.cover || 'https://via.placeholder.com/150'}
              style={{ height: '180px', objectFit: 'cover' }}
            />
            <Card.Body>
              <Card.Title>{order.name}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                Seller: {order.seller}
              </Card.Subtitle>
              <Card.Text>Price: ₹{order.price}</Card.Text>
              <Card.Text>
                Ordered on:{' '}
                {order.createdAt?.toDate?.()?.toLocaleString() || 'N/A'}
              </Card.Text>
              <Button
                variant="primary"
                // ✅ Use bookId when redirecting to BookDetails
                onClick={() =>
                  navigate(`/book/${order.bookId}`, { state: order })
                }
              >
                View Details
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Orders;
