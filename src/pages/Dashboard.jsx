import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useAuth } from "../context/AuthContext";

/**
 * Section 8: Dashboard Page for BlogDash
 * - Uses useFetch hook to fetch list of posts
 * - Displays loading, error, or list of posts
 * - Each post links to dynamic route
 */
function Dashboard() {
  const { logout } = useAuth();
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const handleLogout = () => {
    logout();
  };

  return (
    <div
      style={{ minHeight: "100vh", backgroundColor: "#f5f5f5", width: "100%" }}
    >
      {/* Header */}
      <header
        style={{
          backgroundColor: "#1976d2",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <h1 style={{ margin: 0 }}>📝 BlogDash</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            backgroundColor: "rgba(255,255,255,0.2)",
            color: "white",
            border: "1px solid white",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2>📚 All Posts</h2>

        {/* Loading State */}
        {loading && (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              backgroundColor: "white",
              borderRadius: "8px",
            }}
          >
            <div style={{ fontSize: "24px" }}>⏳</div>
            <p>Loading posts...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div
            style={{
              padding: "20px",
              backgroundColor: "#ffebee",
              borderRadius: "8px",
              color: "#c62828",
            }}
          >
            <strong>Error:</strong> {error.message}
          </div>
        )}

        {/* Data State - List of Posts */}
        {data && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {data.slice(0, 12).map((post) => (
              <Link
                key={post.id}
                to={`/dashboard/post/${post.id}`}
                style={{ textDecoration: "none" }}
              >
                <article
                  style={{
                    backgroundColor: "white",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    cursor: "pointer",
                    height: "150px",
                    overflow: "hidden",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(0,0,0,0.15)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 4px rgba(0,0,0,0.1)";
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 10px 0",
                      color: "#1976d2",
                      fontSize: "16px",
                      lineHeight: "1.4",
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      color: "#666",
                      fontSize: "14px",
                      lineHeight: "1.5",
                      margin: 0,
                    }}
                  >
                    {post.body.substring(0, 100)}...
                  </p>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
