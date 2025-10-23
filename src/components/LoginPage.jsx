import { useState } from "react";
import LoginForm from "./LoginForm";
import CharacterDisplay from "./CharacterDisplay";
import { useMouseTracking } from "../hooks/useMouseTracking";
import Signup from "./Signup";
import ForgetPassword from "./ForgetPassword";
import SuccessNotification from "./Ui/SuccessNotification";

const LoginPage = () => {
  const {
    mousePosition,
    isTracking,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  } = useMouseTracking();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [mode, setMode] = useState("login"); // 'login' | 'signup' | 'forget'
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSad, setIsSad] = useState(false);

  const handleTypingChange = (isTyping) => {
    setIsTyping(isTyping);
  };

  const handleSignupSuccess = (successData) => {
    setShowSuccess(true);
    setSuccessMessage(successData.message);
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessMessage("");
    }, 3000);
  };

  const handleResetSuccess = (successData) => {
    setShowSuccess(true);
    setSuccessMessage(successData.message);
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessMessage("");
      setMode("login"); // Go back to login after reset
    }, 3000);
  };

  const handlePasswordEyeToggle = (isVisible) => {
    setIsPasswordVisible(isVisible);
  };

  const handleLoginSuccess = (successData) => {
    setShowSuccess(true);
    setSuccessMessage(successData.message);

    // Auto-hide after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessMessage("");
    }, 3000);
  };

  const handleValidationError = () => {
    // Make characters sad for 5 seconds
    setIsSad(true);
    setTimeout(() => {
      setIsSad(false);
    }, 5000);
  };

  //  character behavior when password is visible
  // "close" = characters close their eyes
  // "left" = characters look to the left
  const behaveToPasswordVisiblity = "close"; // Options: "close" or "left"

  return (
    <div className="min-h-screen flex flex-col w-full">
      {/* Success Notification */}
      <SuccessNotification
        message={successMessage}
        isVisible={showSuccess}
        onClose={() => {
          setShowSuccess(false);
          setSuccessMessage("");
        }}
      />

      {/* Main content area */}
      <div
        className="flex items-center justify-center lg:flex-row"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}>
        {/* Character Display (Left Side) */}
        <CharacterDisplay
          mousePosition={mousePosition}
          isTracking={isTracking}
          isEyesClosed={behaveToPasswordVisiblity === "close" && isPasswordVisible}
          isLookingRight={!isTracking} // Normal behavior: look right when not tracking
          isLookingLeft={isPasswordVisible && behaveToPasswordVisiblity === "left"} // Look left when password visible and behavior is "left"
          isTyping={isTyping}
          isSad={isSad}
        />
        {/* Auth Panel (Right Side) */}
        {mode === "login" ? (
          <LoginForm
            onTypingChange={handleTypingChange}
            onPasswordEyeToggle={handlePasswordEyeToggle}
            onLoginSuccess={handleLoginSuccess}
            onValidationError={handleValidationError}
            onSwitchToSignup={() => setMode("signup")}
            onSwitchToForget={() => setMode("forget")}
          />
        ) : mode === "signup" ? (
          <Signup
            onTypingChange={handleTypingChange}
            onPasswordEyeToggle={handlePasswordEyeToggle}
            onSignupSuccess={handleSignupSuccess}
            onValidationError={handleValidationError}
            onSwitchToLogin={() => setMode("login")}
          />
        ) : (
          <ForgetPassword
            onResetSuccess={handleResetSuccess}
            onValidationError={handleValidationError}
            onBackToLogin={() => setMode("login")}
          />
        )}
      </div>
    </div>
  );
};

export default LoginPage;
