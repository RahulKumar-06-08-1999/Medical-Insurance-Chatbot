import { useContext, useState, useEffect, useRef } from "react";
import { assets } from "../../assets/assets";
import "./QuantumChatStyles.css";
import { ChatContext } from "../../context/ChatState";
import { SocketConnectionContext } from "../../context/SocketConnectionState";
import { AuthenticationContext } from "../../context/AuthenticationState";
import UserProfilePanel from "../auth/UserProfilePanel";
import WelcomePage from "../auth/WelcomePage";

const QuantumChatInterface = () => {
  const { setInput, input } = useContext(ChatContext);
  const { isConnected, sendMessage, messages, loading } =
    useContext(SocketConnectionContext);
  const { user } = useContext(AuthenticationContext);
  const [localShowResults, setLocalShowResults] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Show messages as soon as we have any
    if (messages.length > 0 && user) {
      setLocalShowResults(true);
      // Use setTimeout to ensure DOM is updated before scrolling
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, user]);

  const onSent = () => {
    if (input.trim() === "" || !user) return;
    setLocalShowResults(true);
    const success = sendMessage(input, user);
    if (!success) {
      // Handle error if needed
    }
    setInput("");
  };

  const handleCardClick = (promptText) => {
    setInput(promptText);
  };

  // Function to get random background color for letter avatars
  const getRandomColor = (name) => {
    const colors = [
      "#1abc9c",
      "#2ecc71",
      "#3498db",
      "#9b59b6",
      "#34495e",
      "#16a085",
      "#27ae60",
      "#2980b9",
      "#8e44ad",
      "#2c3e50",
      "#e74c3c",
      "#d35400",
      "#c0392b",
      "#f39c12",
      "#e67e22",
    ];
    // Use name to deterministically select a color
    const charCodeSum = Array.from(name || "").reduce(
      (sum, char) => sum + char.charCodeAt(0),
      0
    );
    return colors[charCodeSum % colors.length];
  };

  // Letter Avatar component
  const LetterAvatar = ({ name }) => {
    const firstLetter =
      name && name.length > 0 ? name.charAt(0).toUpperCase() : "?";
    const bgColor = getRandomColor(name);

    return (
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: bgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        {firstLetter}
      </div>
    );
  };

  // Render login page if user is not authenticated
  if (!user) {
    return <WelcomePage />;
  }

  // Main chat UI for authenticated users
  return (
    <div className="quantum-main">
      <div className="quantum-nav">
        <div className="quantum-nav-left">
          <div className="quantum-logo-container">
            <span className="quantum-medical-icon">💙</span>
            <div className="quantum-app-title">
              <h1>CancerCare</h1>
              <span className="quantum-app-subtitle">Insurance Assistant</span>
            </div>
          </div>
          <div
            className={`quantum-connection-status ${
              isConnected ? "connected" : "disconnected"
            }`}
          >
            {isConnected ? "Connected" : "Reconnecting..."}
          </div>
        </div>
        <div className="quantum-nav-right">
          <UserProfilePanel />
        </div>
      </div>
      <div className="quantum-main-container">
        {!localShowResults || messages.length === 0 ? (
          <div className="quantum-connecting-container">
            <div className="quantum-connecting-animation">
              <div className="quantum-connecting-circle"></div>
              <div className="quantum-connecting-circle"></div>
              <div className="quantum-connecting-circle"></div>
            </div>
            <p className="quantum-connecting-text">
              {isConnected
                ? `Hello ${user.given_name}, welcome to your cancer care insurance support`
                : "Connecting to your insurance assistant..."}
            </p>
            <p className="quantum-connecting-subtext">
              Ask any questions about your cancer coverage, benefits, or claims
            </p>
          </div>
        ) : (
          <div className="quantum-result-container">
            <div className="quantum-chat-header">
              <h3>Cancer Insurance Support Chat</h3>
            </div>
            <div className="quantum-result">
              {messages.map((message, index) =>
                message.role === "user" ? (
                  <div className="quantum-result-title" key={index}>
                    {message.user && message.user.picture ? (
                      <img src={message.user.picture} alt={message.user.name} />
                    ) : (
                      <LetterAvatar
                        name={message.user ? message.user.name : "You"}
                      />
                    )}
                    <div className="quantum-user-message-content">
                      <p className="quantum-user-name">
                        {message.user ? message.user.name : "You"}
                      </p>
                      <p>{message.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="quantum-result-data" key={index}>
                    <img src={assets.gemini_icon} alt="" />
                    {index === messages.length - 1 && loading ? (
                      <div className="quantum-loader">
                        <hr />
                        <hr />
                        <hr />
                      </div>
                    ) : (
                      <p
                        dangerouslySetInnerHTML={{ __html: message.content }}
                      ></p>
                    )}
                  </div>
                )
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        <div className="quantum-main-bottom">
          {messages.length > 0 ? (
            <div className="quantum-search-box">
              <input
                onChange={(e) => {
                  setInput(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onSent();
                  }
                }}
                value={input}
                type="text"
                placeholder={`Ask about your cancer insurance coverage...`}
              />
              <div>
                <img
                  src={assets.send_icon}
                  alt=""
                  onClick={() => {
                    if (input === "") return;
                    onSent();
                  }}
                />
              </div>
            </div>
          ) : (
            ""
          )}
          <div className="quantum-bottom-info">
            {!isConnected && (
              <p style={{ color: "red" }}>
                Connection lost. We're working to restore your secure session.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuantumChatInterface;
