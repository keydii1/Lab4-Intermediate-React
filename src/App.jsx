import { useState } from "react";
import { ThemeContext } from "./context/ThemeContext";

// Section 1-4 Components
import MouseTracker from "./components/MouseTracker";
import UncontrolledLogin from "./components/UncontrolledLogin";
import PostFetcher from "./components/PostFetcher";
import ControlledSignup from "./components/ControlledSignup";

// Section 6-7 Components
import ThemeDemo from "./components/ThemeDemo";
import LocalStorageDemo from "./components/LocalStorageDemo";

import "./App.css";

/**
 * App Component - Demo for Sections 1-7
 * This component demonstrates all the individual exercises.
 * The BlogDash capstone (Section 8) is at the root "/" route.
 *
 * To see the demos, navigate to /demo in the browser.
 */
function App() {
  // State for theme (Section 6)
  const [theme, setTheme] = useState("light");

  // State to toggle MouseTracker (to demonstrate cleanup)
  const [showMouseTracker, setShowMouseTracker] = useState(false);

  // State for active section
  const [activeSection, setActiveSection] = useState(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const sections = [
    { id: 1, title: "useEffect - MouseTracker", component: "mouseTracker" },
    {
      id: 2,
      title: "useRef - UncontrolledLogin",
      component: "uncontrolledLogin",
    },
    { id: 3, title: "Data Fetching - PostFetcher", component: "postFetcher" },
    { id: 4, title: "Forms - ControlledSignup", component: "controlledSignup" },
    { id: 6, title: "Context API - ThemeDemo", component: "themeDemo" },
    { id: 7, title: "Custom Hooks - LocalStorage", component: "localStorage" },
  ];

  return (
    <ThemeContext.Provider value={theme}>
      <div
        style={{
          padding: "20px",
          maxWidth: "900px",
          margin: "0 auto",
          backgroundColor: theme === "light" ? "#fff" : "#121212",
          minHeight: "100vh",
          color: theme === "light" ? "#333" : "#fff",
        }}
      >
        <h1>⚛️ Lab 4: Intermediate React - Demos</h1>
        <p>
          This page demonstrates Sections 1-7. The BlogDash capstone is at the
          root "/".
        </p>

        {/* Theme Toggle Button (Section 6) */}
        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={toggleTheme}
            style={{
              padding: "10px 20px",
              backgroundColor: theme === "light" ? "#333" : "#fff",
              color: theme === "light" ? "#fff" : "#333",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Toggle Theme: {theme.toUpperCase()}
          </button>
        </div>

        {/* Section Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() =>
                setActiveSection(
                  activeSection === section.component ? null : section.component
                )
              }
              style={{
                padding: "10px 15px",
                backgroundColor:
                  activeSection === section.component ? "#1976d2" : "#e0e0e0",
                color: activeSection === section.component ? "#fff" : "#333",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Section {section.id}: {section.title.split(" - ")[0]}
            </button>
          ))}
        </div>

        {/* Active Component Display */}
        <div style={{ marginTop: "20px" }}>
          {activeSection === "mouseTracker" && (
            <div>
              <div style={{ marginBottom: "10px" }}>
                <button
                  onClick={() => setShowMouseTracker(!showMouseTracker)}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: showMouseTracker ? "#f44336" : "#4caf50",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  {showMouseTracker
                    ? "Unmount MouseTracker"
                    : "Mount MouseTracker"}
                </button>
                <span style={{ marginLeft: "10px", fontSize: "14px" }}>
                  (Toggle to see cleanup function in console)
                </span>
              </div>
              {showMouseTracker && <MouseTracker />}
            </div>
          )}

          {activeSection === "uncontrolledLogin" && <UncontrolledLogin />}
          {activeSection === "postFetcher" && <PostFetcher />}
          {activeSection === "controlledSignup" && <ControlledSignup />}
          {activeSection === "themeDemo" && <ThemeDemo />}
          {activeSection === "localStorage" && <LocalStorageDemo />}
        </div>

        {!activeSection && (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              backgroundColor: theme === "light" ? "#f5f5f5" : "#333",
              borderRadius: "8px",
            }}
          >
            <p>👆 Select a section above to view the demo</p>
          </div>
        )}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
