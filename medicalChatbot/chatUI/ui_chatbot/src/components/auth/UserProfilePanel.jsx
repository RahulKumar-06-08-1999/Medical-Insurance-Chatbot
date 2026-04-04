import { useContext, useState, useEffect, useRef } from "react";
import { AuthenticationContext } from "../../context/AuthenticationState";
import "./AuthStyles.css";

const UserProfilePanel = () => {
  const { user, logout } = useContext(AuthenticationContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Handle clicks outside the dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="auth-user-profile" ref={dropdownRef}>
      <img
        src={user.picture}
        alt={user.name}
        className="auth-user-avatar"
        onClick={toggleDropdown}
      />
      <div className={`auth-user-dropdown ${isDropdownOpen ? "show" : ""}`}>
        <div className="auth-user-info">
          <p className="auth-user-name">{user.name}</p>
          <p className="auth-user-email">{user.email}</p>
        </div>
        <div className="auth-dropdown-divider"></div>
        <button className="auth-logout-button" onClick={logout}>
          Sign out
        </button>
      </div>
    </div>
  );
};

export default UserProfilePanel;
