import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ id, name, seller, price, cover }) => {
  const navigate = useNavigate();

  // ✅ Pass id along with other props to BookDetails
  const handleViewDetails = () => {
    navigate(`/book/${id}`, {
      state: { id, name, seller, price, cover },
    });
  };

  return (
    <Card
      style={{ width: '18rem', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
      className="mb-3"
    >
      <Card.Img
        variant="top"
        src={cover || "https://via.placeholder.com/150"}
        alt={name}
        style={{ height: '180px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title
          className="mb-2"
          style={{ fontWeight: '600', fontSize: '1.2rem' }}
        >
          {name}
        </Card.Title>
        <Card.Subtitle
          className="mb-2 text-muted"
          style={{ fontSize: '0.9rem' }}
        >
          Author / Seller: {seller}
        </Card.Subtitle>
        <Card.Text
          style={{ fontWeight: '500', fontSize: '1rem', color: '#007bff' }}
        >
          Price: ₹{price}
        </Card.Text>
        <Button
          variant="primary"
          className="w-100"
          onClick={handleViewDetails}
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
