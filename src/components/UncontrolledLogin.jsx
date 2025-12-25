import { useRef } from "react";

/**
 * Section 2.1: UncontrolledLogin Component
 * - Uses useRef to create a reference to the input element
 * - Demonstrates DOM reference with useRef
 * - Accesses input value via ref.current.value
 */
function UncontrolledLogin() {
  // Create a ref for the username input
  const usernameRef = useRef(null);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Access the input value through the ref
    const username = usernameRef.current.value;
    alert(`Username entered: ${username}`);
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#e3f2fd",
        borderRadius: "8px",
        margin: "10px 0",
      }}
    >
      <h2>🔐 Uncontrolled Login (useRef)</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            ref={usernameRef}
            placeholder="Enter your username"
            style={{
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginLeft: "10px",
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
      <p style={{ marginTop: "10px", fontSize: "14px", color: "#666" }}>
        This form uses <code>useRef</code> to access the input value directly
        from the DOM.
      </p>
    </div>
  );
}

export default UncontrolledLogin;
