import { createContext } from "react";

/**
 * Section 6.2: ThemeContext
 * - Creates a context for light/dark theme
 * - Default value is 'light'
 */
export const ThemeContext = createContext("light");

export default ThemeContext;
