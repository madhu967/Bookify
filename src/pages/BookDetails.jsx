import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useFirebase } from '../context/Firebase';

const BookDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const firebase = useFirebase();

  // ✅ Get data safely from location.state
  const { id, name, seller, price, cover, ownerEmail } = location.state || {};

  // If no book details, show fallback
  if (!id || !name) return <p>Book details not found.</p>;

  const description = `The book "${name}" is sold by ${seller}. It is priced at ₹${price}. This is a high-quality book that readers will find valuable and enjoyable.`;

  const handleBuy = async () => {
    if (!firebase.user) {
      alert("Please login to buy the book.");
      navigate("/login");
      return;
    }

    try {
      // ✅ Pass id to ensure bookId is stored in orders
      await firebase.placeOrder({
        id,
        name,
        seller,
        cover,
        price,
        ownerEmail,
      });

      alert(`You have successfully bought "${name}" from ${seller} for ₹${price}`);
      navigate("/book/orders"); // Redirect to orders page
    } catch (err) {
      console.error("Failed to place order:", err);
      alert("Failed to complete the order. Try again.");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <Button variant="secondary" onClick={() => navigate(-1)} className="mb-3">
        ← Back
      </Button>
      <Card
        style={{
          maxWidth: '600px',
          margin: '0 auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <Card.Img
          variant="top"
          src={cover || "https://via.placeholder.com/300x200"}
          alt={name}
          style={{ height: '300px', objectFit: 'cover' }}
        />
        <Card.Body>
          <Card.Title>{name}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            Author / Seller: {seller}
          </Card.Subtitle>
          <Card.Text
            style={{ fontWeight: '500', fontSize: '1.1rem', color: '#007bff' }}
          >
            Price: ₹{price}
          </Card.Text>
          <Card.Text>{description}</Card.Text>
          {ownerEmail && (
            <Card.Text>
              <strong>Contact Owner:</strong> {ownerEmail}
            </Card.Text>
          )}
          <Button variant="success" className="w-100" onClick={handleBuy}>
            Buy Now
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default BookDetails;
