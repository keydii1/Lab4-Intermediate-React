import { Outlet, Link } from "react-router-dom";

/**
 * Section 5.2: Layout Component
 * - Root layout with navigation bar
 * - Renders Outlet for child routes
 */
function Layout() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav
        style={{
          backgroundColor: "#1976d2",
          padding: "15px 20px",
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <span style={{ color: "white", fontWeight: "bold", fontSize: "18px" }}>
          ⚛️ React Router Demo
        </span>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
        >
          Home
        </Link>
        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
        >
          About
        </Link>
        <Link
          to="/users/42"
          style={{
            color: "white",
            textDecoration: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
        >
          User 42
        </Link>
      </nav>

      {/* Main Content - Child routes render here */}
      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#f5f5f5",
          padding: "20px",
          textAlign: "center",
          color: "#666",
        }}
      >
        Lab 4: Intermediate React - MSc. Tran Vinh Khiem
      </footer>
    </div>
  );
}

export default Layout;
