import { useEffect } from "react";

/**
 * Section 1.3: MouseTracker Component
 * - Uses useEffect to add 'mousemove' event listener
 * - Logs clientX and clientY to console
 * - Implements cleanup function to remove event listener
 */
function MouseTracker() {
  useEffect(() => {
    // Event handler to log mouse position
    const handleMouseMove = (e) => {
      console.log(`Mouse Position: X=${e.clientX}, Y=${e.clientY}`);
    };

    // Add event listener when component mounts
    window.addEventListener("mousemove", handleMouseMove);
    console.log("MouseTracker: Event listener added");

    // Cleanup function - removes event listener when component unmounts
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      console.log("MouseTracker: Event listener removed (cleanup)");
    };
  }, []); // Empty dependency array - runs only on mount/unmount

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#e8f5e9",
        borderRadius: "8px",
        margin: "10px 0",
      }}
    >
      <h2>🖱️ Mouse Tracker</h2>
      <p>Move your mouse around and check the console for position logs.</p>
      <p>
        <strong>Note:</strong> The cleanup function will remove the event
        listener when this component unmounts.
      </p>
    </div>
  );
}

export default MouseTracker;
