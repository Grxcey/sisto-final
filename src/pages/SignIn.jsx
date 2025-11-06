import React, { useState } from "react";
import { Breadcrumb, Button, Form } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router";

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSignIn = async () => {
    const { email, password } = formData;

    if (!email.trim() || !password.trim()) {
      alert("Please enter both email and password!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3005/api/login", { email, password });

      if (response.data.success) {
        alert(`Welcome back, ${response.data.name}`);
        navigate("/dashboard"); // Redirect to dashboard
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error("Sign in error:", error);
      alert("Failed to sign in");
    }
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Sign In</Breadcrumb.Item>
      </Breadcrumb>

      <h3>Sign In</h3>
      <Form style={{ maxWidth: "400px", margin: "0 auto" }}> {/* Center the form */}
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </Form.Group>

        <Button
          variant="primary"
          style={{ width: "100%" }}
          onClick={handleSignIn}
        >
          Sign In
        </Button>
      </Form>

      <div className="text-center mt-3">
        <p>
          Don't have an account?{" "}
          <Button variant="link" onClick={() => navigate("/sign-up")}>
            Create Account
          </Button>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
