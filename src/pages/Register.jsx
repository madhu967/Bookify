import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../context/Firebase';

const Register = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (firebase.isLoggedIn) {
      navigate('/');
    }
  }, [firebase.isLoggedIn, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const user = await firebase.signup(email, password, name);
      console.log("Signup successful:", user);
      navigate('/'); // redirect after signup
    } catch (err) {
      console.error("Signup failed:", err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        alert("Email already in use. Please login instead.");
      } else {
        alert(`Signup failed: ${err.message}`);
      }
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await firebase.loginWithGoogle();
      console.log("Google signup/login successful:", result);
      navigate('/');
    } catch (err) {
      console.error("Google signup failed:", err.code, err.message);
      alert(`Google signup failed: ${err.message}`);
    }
  };

  return (
    <div className='container mt-5'>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Full Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Form.Text className="text-muted">
            We'll never share your email with anyone else.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className='me-2'>
          Create Account
        </Button>

        <Button variant="danger" onClick={handleGoogleSignup} className='me-2'>
          Signup with Google
        </Button>

        <Button variant="success" onClick={() => navigate('/login')}>
          Go to Login
        </Button>
      </Form>
    </div>
  );
};

export default Register;
