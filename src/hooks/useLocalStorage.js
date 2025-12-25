import { useState } from "react";

/**
 * Section 7.2: useLocalStorage Custom Hook
 * - Similar to useState but syncs with localStorage
 * - Persists value across page refreshes
 *
 * @param {string} key - localStorage key
 * @param {*} initialValue - default value if key doesn't exist
 * @returns {[*, Function]} - [storedValue, setValue]
 */
function useLocalStorage(key, initialValue) {
  // Initialize state with value from localStorage or initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Try to get item from localStorage
      const item = window.localStorage.getItem(key);
      // If item exists, parse and return it
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error occurs, return initialValue
      console.error("Error reading from localStorage:", error);
      return initialValue;
    }
  });

  // Create a wrapped setter function
  const setValue = (value) => {
    try {
      // Allow value to be a function (like useState)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      // Update state
      setStoredValue(valueToStore);
      // Save to localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
