import { useState } from "react";

/**
 * Section 4.1: ControlledSignup Component
 * - Uses useState with a single state object
 * - Controlled inputs with value tied to state
 * - Single handleChange function using event.target.name
 * - onSubmit logs formData to console
 */
function ControlledSignup() {
  // Single state object for form data
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Single handleChange function for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value, // Dynamically update the correct key
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#fff8e1",
        borderRadius: "8px",
        margin: "10px 0",
      }}
    >
      <h2>📝 Controlled Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginLeft: "10px",
              width: "250px",
            }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginLeft: "10px",
              width: "250px",
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </form>
      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: "#fff",
          borderRadius: "4px",
        }}
      >
        <strong>Current State:</strong>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

export default ControlledSignup;
