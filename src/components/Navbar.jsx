import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import Dropdown from 'react-bootstrap/Dropdown';
import { useFirebase } from '../context/Firebase';
import { useNavigate } from 'react-router-dom';

const MyNavbar = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await firebase.logout(); // ✅ correct method name
      navigate('/login');
    } catch (err) {
      console.error("Logout failed:", err);
      alert("Logout failed. Try again.");
    }
  };

  return (
    <Navbar bg="dark" data-bs-theme="dark" className="mb-3">
      <Container>
        <Navbar.Brand href="/">BookStore</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="/">Home</Nav.Link>
          <Nav.Link href="/book/list">Add Listing</Nav.Link>
          <Nav.Link href="/book/orders">Orders</Nav.Link>
        </Nav>

        {firebase.isLoggedIn ? (
          <Dropdown align="end">
            <Dropdown.Toggle 
              variant="outline-light" 
              id="dropdown-profile" 
              className="d-flex align-items-center"
            >
              <Image
                src={firebase.user?.photoURL || "https://via.placeholder.com/40"}
                roundedCircle
                width={40}
                height={40}
                className="me-2"
              />
              {firebase.user?.displayName || firebase.user?.email}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => navigate('/profile')}>View Profile</Dropdown.Item>
              <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <Button variant="outline-light" onClick={() => navigate('/login')}>
            Login
          </Button>
        )}
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
