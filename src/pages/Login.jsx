import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

import { useFirebase } from '../context/Firebase';

const Login = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (firebase.isLoggedIn) {
      navigate('/');
    }
  }, [firebase.isLoggedIn, navigate]);

  // Email/password login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await firebase.login(email, password);
      console.log("Login successful:", result);
      navigate('/');
    } catch (error) {
      console.error("Login failed:", error.code, error.message);
      if (error.code === 'auth/user-not-found') {
        setToastMessage("Email not registered. Please sign up first!");
      } else if (error.code === 'auth/wrong-password') {
        setToastMessage("Wrong password. Please try again!");
      } else {
        setToastMessage(`Login failed: ${error.message}`);
      }
      setShowToast(true);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      const result = await firebase.loginWithGoogle();
      console.log("Google login successful:", result);
      navigate('/');
    } catch (error) {
      console.error("Google login failed:", error.code, error.message);
      if (error.message.includes("already exists")) {
        setToastMessage(error.message); // Friendly message from FirebaseProvider
      } else {
        setToastMessage(`Google login failed: ${error.message}`);
      }
      setShowToast(true);
    }
  };

  return (
    <div className='container mt-5'>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Enter email"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Login
        </Button>
      </Form>

      <h1 className='mt-5 mb-5'>OR</h1>
      <Button onClick={handleGoogleLogin} variant='danger' className='me-2'>
        Sign In With Google
      </Button>

      <Button variant='success' onClick={() => navigate('/register')}>
        Go to Signup
      </Button>

      <ToastContainer position="top-center" className="p-3">
        <Toast
          bg="danger"
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={3000}
          autohide
        >
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default Login;
