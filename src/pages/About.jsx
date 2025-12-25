import { useNavigate } from "react-router-dom";

/**
 * Section 5.1: About Page
 * - Uses useNavigate hook for programmatic navigation
 * - Button navigates back to home
 */
function About() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📖 About Page</h1>
      <p>This is the About page demonstrating React Router v6 features.</p>

      <div style={{ marginTop: "20px" }}>
        <h3>Key Features Demonstrated:</h3>
        <ul>
          <li>createBrowserRouter setup</li>
          <li>RouterProvider configuration</li>
          <li>Link component for navigation</li>
          <li>useNavigate hook for programmatic navigation</li>
          <li>Nested routes with Outlet</li>
          <li>Dynamic routes with useParams</li>
        </ul>
      </div>

      <button
        onClick={handleGoHome}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        🏠 Go Back Home (useNavigate)
      </button>
    </div>
  );
}

export default About;
