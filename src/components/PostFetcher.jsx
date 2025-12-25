import { useState, useEffect } from "react";

/**
 * Section 3.2: PostFetcher Component
 * - Fetches data from JSONPlaceholder API
 * - Manages three states: data, loading, error
 * - Implements full state flow with try/catch/finally
 * - Uses conditional rendering for each state
 */
function PostFetcher() {
  // State variables for data fetching
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Async function to fetch data
    const fetchData = async () => {
      setLoading(true); // Good practice for re-fetching

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1"
        );

        // Check for HTTP errors (fetch doesn't throw on 404)
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
        setError(null);
      } catch (err) {
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array - fetch only on mount

  // Conditional rendering based on state
  if (loading) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#fff3e0",
          borderRadius: "8px",
          margin: "10px 0",
        }}
      >
        <h2>📡 Post Fetcher</h2>
        <div>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#ffebee",
          borderRadius: "8px",
          margin: "10px 0",
        }}
      >
        <h2>📡 Post Fetcher</h2>
        <div style={{ color: "red" }}>Error: {error.message}</div>
      </div>
    );
  }

  if (data) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f3e5f5",
          borderRadius: "8px",
          margin: "10px 0",
        }}
      >
        <h2>📡 Post Fetcher</h2>
        <h3>{data.title}</h3>
        <p>{data.body}</p>
        <p style={{ fontSize: "12px", color: "#666" }}>Post ID: {data.id}</p>
      </div>
    );
  }

  return null;
}

export default PostFetcher;
