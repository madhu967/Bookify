import React, { useEffect, useState } from 'react'
import { useFirebase } from '../context/Firebase';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const [name, setName] = useState(firebase.user?.displayName || "");
  const [photo, setPhoto] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!firebase.isLoggedIn) {
      navigate('/login');
    }
  }, [firebase.isLoggedIn, navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      let photoURL = firebase.user?.photoURL;

      if (photo) {
        const formData = new FormData();
        formData.append("file", photo);
        formData.append("upload_preset", "book_covers");

        const res = await fetch("https://api.cloudinary.com/v1_1/dk6ewm6o3/image/upload", {
          method: "POST",
          body: formData
        });

        if (!res.ok) throw new Error("Cloudinary upload failed");

        const data = await res.json();
        photoURL = data.secure_url;
      }

      await firebase.updateUserProfile({ displayName: name, photoURL });

      // Optionally update local user state immediately
      if (firebase.user) {
        firebase.user.displayName = name;
        firebase.user.photoURL = photoURL;
      }

      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <Card style={{ width: '24rem', textAlign: 'center' }} className="shadow p-3 mb-5 bg-white rounded">
        <Card.Img 
          variant="top" 
          src={firebase.user?.photoURL || "https://via.placeholder.com/150"} 
          style={{ width: '150px', height: '150px', margin: '0 auto', borderRadius: '50%' }}
        />
        <Card.Body>
          <Card.Title>{firebase.user?.displayName || "No Name"}</Card.Title>
          <Card.Text>
            <strong>Email:</strong> {firebase.user?.email}
          </Card.Text>

          <Form onSubmit={handleUpdateProfile}>
            <Form.Group className="mb-3" controlId="formProfileName">
              <Form.Label>Update Name</Form.Label>
              <Form.Control 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Enter new name"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formProfilePhoto">
              <Form.Label>Update Profile Picture</Form.Label>
              <Form.Control 
                type="file" 
                onChange={(e) => setPhoto(e.target.files[0])} 
              />
            </Form.Group>

            <Button variant="success" type="submit" disabled={updating}>
              {updating ? "Updating..." : "Update Profile"}
            </Button>
          </Form>

          <Button variant="primary" className="mt-3" onClick={() => navigate('/')}>
            Go Home
          </Button>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Profile;
