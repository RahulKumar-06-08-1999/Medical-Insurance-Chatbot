import QuantumChatInterface from "./components/main/QuantumChatInterface";
import SidebarNavigation from "./components/sidebar/SidebarNavigation";
import { SocketConnectionProvider } from "./context/SocketConnectionState";
import { GoogleOAuthProvider } from "@react-oauth/google";
import AuthenticationProvider from "./context/AuthenticationState";

// Use environment variable for Google Client ID with Vite's import.meta.env
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

const NebulaChatApp = () => {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthenticationProvider>
        <SocketConnectionProvider>
          {/* <SidebarNavigation/> */}
          <QuantumChatInterface />
        </SocketConnectionProvider>
      </AuthenticationProvider>
    </GoogleOAuthProvider>
  );
};

export default NebulaChatApp;
