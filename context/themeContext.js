import React, { createContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../constants/colors";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemScheme = useColorScheme(); // dark أو light
  const [isDark, setIsDark] = useState(systemScheme == "dark");

  useEffect(() => {
    AsyncStorage.getItem("theme").then((value) => {
      if (value === "dark") setIsDark(true);
      else if (value === "light") setIsDark(false);
    });
  }, []);

  const toggleTheme = async () => {
    setIsDark((prev) => {
      const newTheme = !prev;
      AsyncStorage.setItem("theme", newTheme ? "dark" : "light");
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme: isDark ? Colors.dark : Colors.light }}>
      {children}
    </ThemeContext.Provider>
  );
};