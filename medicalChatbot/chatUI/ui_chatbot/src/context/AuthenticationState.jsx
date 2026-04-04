import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthenticationContext = createContext();

export const AuthenticationProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check for existing token in localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("googleToken");
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        setUser(decodedUser);
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem("googleToken");
      }
    }
  }, []);

  const login = (credentialResponse) => {
    localStorage.setItem("googleToken", credentialResponse.credential);
    const decodedUser = jwtDecode(credentialResponse.credential);
    setUser(decodedUser);
  };

  const logout = () => {
    // Clear local storage
    localStorage.removeItem("googleToken");

    // Clear any conversation data from localStorage if exists
    localStorage.removeItem("chatHistory");

    // Reset user state
    setUser(null);

    // Reload the application to clear all in-memory state
    window.location.reload();
  };

  return (
    <AuthenticationContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthenticationContext.Provider>
  );
};

export default AuthenticationProvider;
