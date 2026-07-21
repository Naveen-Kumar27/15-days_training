import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("darkMode", "false");
    const root = window.document.documentElement;
    root.classList.remove("dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ darkMode: false, setDarkMode: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
