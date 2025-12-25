import { useParams, Link } from "react-router-dom";

/**
 * Section 5.2: UserProfile Page
 * - Uses useParams hook to read userId from URL
 * - Demonstrates dynamic routing
 */
function UserProfile() {
  // Get the userId parameter from the URL
  const { userId } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h1>👤 Profile for User: {userId}</h1>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
        }}
      >
        <h3>User Information</h3>
        <p>
          <strong>User ID:</strong> {userId}
        </p>
        <p>
          <strong>Status:</strong> Active
        </p>
        <p style={{ color: "#666", fontSize: "14px" }}>
          This page demonstrates the <code>useParams</code> hook to read dynamic
          URL parameters.
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Link
          to="/"
          style={{
            color: "#1976d2",
            textDecoration: "none",
            padding: "8px 16px",
            backgroundColor: "#e3f2fd",
            borderRadius: "4px",
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default UserProfile;
