import { createContext, useEffect, useState, useCallback } from "react";

export const SocketConnectionContext = createContext();

export const SocketConnectionProvider = ({ children }) => {
  const [ws, setWs] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connectionAttempts, setConnectionAttempts] = useState(0);

  useEffect(() => {
    // Create WebSocket connection
    const websocket = new WebSocket("ws://127.0.0.1:8000/chat");

    // Event listeners
    websocket.onopen = () => {
      console.log("WebSocket connection established");
      setIsConnected(true);

      // Clear messages on every new connection or reconnection
      setMessages([]);
      localStorage.removeItem("chatHistory");
    };

    websocket.onclose = () => {
      console.log("WebSocket connection closed");
      setIsConnected(false);

      // Increment connection attempts to track reconnections
      setConnectionAttempts((prev) => prev + 1);
    };

    websocket.onerror = (error) => {
      console.error("WebSocket error:", error);
      setIsConnected(false);
    };

    websocket.onmessage = (event) => {
      console.log("Received message:", event.data);
      // Add new AI message
      setMessages((prev) => {
        const updatedMessages = [...prev, { role: "ai", content: event.data }];
        localStorage.setItem("chatHistory", JSON.stringify(updatedMessages));
        return updatedMessages;
      });
      setLoading(false);
    };

    setWs(websocket);

    // Cleanup on unmount
    return () => {
      if (websocket) {
        websocket.close();
      }
    };
  }, [connectionAttempts]); // Re-run effect when connection attempts change

  // Send message function
  const sendMessage = useCallback(
    (message, user = null) => {
      if (ws && isConnected) {
        setLoading(true);
        // Add user message to history with user info
        setMessages((prev) => {
          const updatedMessages = [
            ...prev,
            {
              role: "user",
              content: message,
              user: user
                ? {
                    name: user.name,
                    given_name: user.given_name,
                    picture: user.picture,
                    email: user.email,
                  }
                : null,
            },
          ];
          localStorage.setItem("chatHistory", JSON.stringify(updatedMessages));
          return updatedMessages;
        });
        ws.send(message);
        return true;
      }
      return false;
    },
    [ws, isConnected]
  );

  // Clear messages
  const clearMessages = useCallback(() => {
    setMessages([]);
    localStorage.removeItem("chatHistory");
  }, []);

  return (
    <SocketConnectionContext.Provider
      value={{
        isConnected,
        sendMessage,
        messages,
        loading,
        clearMessages,
      }}
    >
      {children}
    </SocketConnectionContext.Provider>
  );
};
