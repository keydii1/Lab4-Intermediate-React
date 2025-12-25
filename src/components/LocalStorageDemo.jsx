import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Section 7.2: LocalStorageDemo Component
 * - Demonstrates the useLocalStorage custom hook
 * - Creates a persistent counter that survives page refresh
 */
function LocalStorageDemo() {
  // Use the custom hook for a persistent counter
  const [count, setCount] = useLocalStorage("myCounter", 0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#e8eaf6",
        borderRadius: "8px",
        margin: "10px 0",
      }}
    >
      <h2>💾 localStorage Demo (Custom Hook)</h2>
      <p>This counter persists even after page refresh!</p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={decrement}
          style={{
            padding: "10px 20px",
            fontSize: "20px",
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          -
        </button>

        <span
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            minWidth: "80px",
            textAlign: "center",
          }}
        >
          {count}
        </span>

        <button
          onClick={increment}
          style={{
            padding: "10px 20px",
            fontSize: "20px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          +
        </button>

        <button
          onClick={reset}
          style={{
            padding: "10px 20px",
            backgroundColor: "#9e9e9e",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginLeft: "10px",
          }}
        >
          Reset
        </button>
      </div>

      <p style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
        Try refreshing the page - the count will be preserved!
        <br />
        localStorage key: <code>"myCounter"</code>
      </p>
    </div>
  );
}

export default LocalStorageDemo;
