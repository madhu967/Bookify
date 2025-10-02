import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../context/Firebase';

const List = () => {
  const [name, setName] = useState('');
  const [isbnNumber, setIsbnNumber] = useState('');
  const [price, setPrice] = useState('');
  const [coverpic, setCoverPic] = useState(null);
  const firebase = useFirebase();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !isbnNumber || !price || !coverpic) {
      alert('Please fill all fields and select a cover file.');
      return;
    }

    try {
      console.log("Book Data:", { name, isbnNumber, price, coverpic });

      await firebase.createBook(name, isbnNumber, Number(price), coverpic);

      alert('Book added successfully!');
      
      // Reset form
      setName('');
      setIsbnNumber('');
      setPrice('');
      setCoverPic(null);
      e.target.reset(); // reset file input
    } catch (err) {
      console.error(err);
      alert('Failed to add book. Check console for details.');
    }
  };

  return (
    <div className="container mt-5">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBookName">
          <Form.Label>Book Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Book Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formIsbnNumber">
          <Form.Label>ISBN Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter ISBN Number"
            value={isbnNumber}
            onChange={(e) => setIsbnNumber(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPrice">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formCoverPic">
          <Form.Label>Cover Picture</Form.Label>
          <Form.Control
            type="file"
            onChange={(e) => setCoverPic(e.target.files[0])}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Add Book
        </Button>
      </Form>
    </div>
  );
};

export default List;
