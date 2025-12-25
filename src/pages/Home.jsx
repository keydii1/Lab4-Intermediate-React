import { Link } from "react-router-dom";

/**
 * Section 5.1 & 5.2: Home Page
 * - Contains Link to /about
 * - Contains Link to /users/123 (dynamic route)
 */
function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🏠 Home Page</h1>
      <p>Welcome to the React Router Demo!</p>

      <div style={{ marginTop: "20px" }}>
        <h3>Navigation Links:</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "10px" }}>
            <Link
              to="/about"
              style={{
                color: "#1976d2",
                textDecoration: "none",
                padding: "8px 16px",
                backgroundColor: "#e3f2fd",
                borderRadius: "4px",
              }}
            >
              📖 Go to About Page
            </Link>
          </li>
          <li style={{ marginBottom: "10px" }}>
            <Link
              to="/users/123"
              style={{
                color: "#388e3c",
                textDecoration: "none",
                padding: "8px 16px",
                backgroundColor: "#e8f5e9",
                borderRadius: "4px",
              }}
            >
              👤 View User Profile (ID: 123)
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
