import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

/**
 * Section 8: PostDetail Page for BlogDash
 * - Uses useParams to get postId from URL
 * - Uses useFetch to fetch single post data
 * - Displays loading, error, or post content
 */
function PostDetail() {
  // Get postId from URL params
  const { postId } = useParams();

  // Fetch single post data
  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "#1976d2",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>📝 BlogDash</h1>
        <Link
          to="/dashboard"
          style={{
            padding: "8px 16px",
            backgroundColor: "rgba(255,255,255,0.2)",
            color: "white",
            border: "1px solid white",
            borderRadius: "4px",
            textDecoration: "none",
          }}
        >
          ← Back to Dashboard
        </Link>
      </header>

      {/* Main Content */}
      <main style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>
        {/* Loading State */}
        {loading && (
          <div
            style={{
              padding: "60px",
              textAlign: "center",
              backgroundColor: "white",
              borderRadius: "8px",
            }}
          >
            <div style={{ fontSize: "32px" }}>⏳</div>
            <p>Loading post...</p>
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

        {/* Data State - Post Content */}
        {data && (
          <article
            style={{
              backgroundColor: "white",
              padding: "40px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "4px 12px",
                backgroundColor: "#e3f2fd",
                borderRadius: "4px",
                color: "#1976d2",
                fontSize: "14px",
                marginBottom: "20px",
              }}
            >
              Post #{data.id}
            </div>

            <h1
              style={{
                margin: "0 0 20px 0",
                color: "#333",
                fontSize: "28px",
                lineHeight: "1.3",
                textTransform: "capitalize",
              }}
            >
              {data.title}
            </h1>

            <p
              style={{
                color: "#555",
                fontSize: "18px",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              {data.body}
            </p>

            <div
              style={{
                marginTop: "30px",
                paddingTop: "20px",
                borderTop: "1px solid #eee",
                color: "#999",
                fontSize: "14px",
              }}
            >
              <p>User ID: {data.userId}</p>
              <p style={{ fontSize: "12px", marginTop: "10px" }}>
                This page uses <code>useParams</code> to read postId: {postId}
              </p>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}

export default PostDetail;
