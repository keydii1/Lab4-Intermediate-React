import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

/**
 * Section 6.2: ThemeDemo Component
 * - Demonstrates deeply nested components consuming context
 * - Structure: ThemeDemo > Dashboard > Toolbar > ThemedButton
 */

// Deeply nested Button component that consumes context
function ThemedButton() {
  // Consume the theme context
  const theme = useContext(ThemeContext);

  const buttonStyles = {
    light: {
      backgroundColor: "#ffffff",
      color: "#333333",
      border: "2px solid #333333",
    },
    dark: {
      backgroundColor: "#333333",
      color: "#ffffff",
      border: "2px solid #ffffff",
    },
  };

  return (
    <button
      className={`button-${theme}`}
      style={{
        ...buttonStyles[theme],
        padding: "10px 20px",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "14px",
      }}
    >
      I'm a {theme} themed button! (className: button-{theme})
    </button>
  );
}

// Toolbar component
function Toolbar() {
  const theme = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: theme === "light" ? "#e0e0e0" : "#424242",
        borderRadius: "4px",
        marginTop: "10px",
      }}
    >
      <h4
        style={{
          color: theme === "light" ? "#333" : "#fff",
          margin: "0 0 10px 0",
        }}
      >
        🔧 Toolbar
      </h4>
      <ThemedButton />
    </div>
  );
}

// Dashboard component
function Dashboard() {
  const theme = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#f5f5f5" : "#616161",
        borderRadius: "8px",
        marginTop: "15px",
      }}
    >
      <h3
        style={{
          color: theme === "light" ? "#333" : "#fff",
          margin: "0 0 10px 0",
        }}
      >
        📊 Dashboard
      </h3>
      <p style={{ color: theme === "light" ? "#666" : "#ccc" }}>
        This dashboard contains a toolbar that contains a button.
      </p>
      <Toolbar />
    </div>
  );
}

// Main ThemeDemo component (to be wrapped with Provider in App)
function ThemeDemo() {
  const theme = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#ffffff" : "#212121",
        borderRadius: "8px",
        margin: "10px 0",
        border: `2px solid ${theme === "light" ? "#e0e0e0" : "#424242"}`,
      }}
    >
      <h2 style={{ color: theme === "light" ? "#333" : "#fff" }}>
        🎨 Theme Demo (Context API)
      </h2>
      <p style={{ color: theme === "light" ? "#666" : "#bbb" }}>
        Current theme: <strong>{theme}</strong>
      </p>
      <p
        style={{ color: theme === "light" ? "#666" : "#bbb", fontSize: "14px" }}
      >
        The button below is deeply nested (App → Dashboard → Toolbar → Button)
        but receives the theme via Context without prop drilling.
      </p>
      <Dashboard />
    </div>
  );
}

export default ThemeDemo;
