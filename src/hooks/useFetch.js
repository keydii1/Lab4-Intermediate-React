import { useState, useEffect } from "react";

/**
 * Section 8: useFetch Custom Hook
 * - Generic data fetching hook with loading, error, and data states
 * - Reusable across multiple components
 *
 * @param {string} url - The URL to fetch data from
 * @returns {{ data: any, loading: boolean, error: Error|null }}
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset states when URL changes
    setLoading(true);
    setData(null);
    setError(null);

    const fetchData = async () => {
      try {
        const response = await fetch(url);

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
  }, [url]); // Re-fetch when URL changes

  return { data, loading, error };
}

export default useFetch;
