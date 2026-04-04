import { useContext } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { AuthenticationContext } from "../../context/AuthenticationState";

const GoogleSignInButton = () => {
  const { login } = useContext(AuthenticationContext);

  return (
    <div className="auth-login-button-container">
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          login(credentialResponse);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
        useOneTap
        shape="circle"
        theme="outline"
        text="signin_with"
        locale="en"
      />
    </div>
  );
};

export default GoogleSignInButton;
