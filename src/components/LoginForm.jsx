import { useState } from "react";
import Input from "./Ui/Input";
import Button from "./Ui/Button";
import checkPasswordStrength, {
  isPhoneNumberLengthValid,
  PHONE_NUMBER_ERROR,
} from "../utils/password";
import Progress from "./Ui/Progressbar";

const LoginForm = ({
  onTypingChange,
  onPasswordEyeToggle,
  onLoginSuccess,
  onSwitchToSignup,
  onSwitchToForget,
  onValidationError,
}) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [strengthScore, setStrengthScore] = useState(0);
  const [strengthErrors, setStrengthErrors] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation function for credentials
  const validateCredentials = () => {
    // Check phone number
    if (!isPhoneNumberLengthValid(phoneNumber)) {
      setPhoneError(PHONE_NUMBER_ERROR);
      return false;
    }

    // Check password strength
    const { isStrong } = checkPasswordStrength(password);
    if (!isStrong) {
      setPhoneError(""); // Clear phone error
      return false;
    }

    return true;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setShowFeedback(true);
    setHasAttemptedSubmit(true);
    setIsSubmitting(true);

    // Validate credentials
    if (validateCredentials()) {
      setPhoneError("");

      // Call parent success handler
      if (onLoginSuccess) {
        onLoginSuccess({
          message: "Login successful! Welcome back!",
          phoneNumber,
          password,
        });
      }

      // Reset form after successful login
      setTimeout(() => {
        setPhoneNumber("");
        setPassword("");
        setShowFeedback(false);
        setHasAttemptedSubmit(false);
        setIsSubmitting(false);
      }, 3000);
    } else {
      // Validation failed - trigger sad characters
      if (onValidationError) {
        onValidationError();
      }
      setIsSubmitting(false);
    }
  };

  const handlePhoneChange = (e) => {
    const next = e.target.value;
    setPhoneNumber(next);

    // Only validate and show error if user has attempted to submit
    if (hasAttemptedSubmit) {
      if (next.length === 0) {
        setPhoneError("");
        return;
      }
      if (!isPhoneNumberLengthValid(next)) {
        setPhoneError(PHONE_NUMBER_ERROR);
      } else {
        setPhoneError("");
      }
    }
  };

  const handlePasswordChange = (e) => {
    const next = e.target.value;
    setPassword(next);

    const { score, errors } = checkPasswordStrength(next);
    setStrengthErrors(errors);
    setStrengthScore(score);

    if (onTypingChange) onTypingChange(next.length > 0 || isPasswordVisible);
  };

  const handlePasswordBlur = () => {
    if (onTypingChange) onTypingChange(isPasswordVisible);
  };

  const handleEyeToggle = (isVisible) => {
    setIsPasswordVisible(isVisible);
    if (onPasswordEyeToggle) {
      onPasswordEyeToggle(isVisible);
    }
    if (onTypingChange) onTypingChange(password.length > 0 || isVisible);
  };

  return (
    <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 md:p-8 flex flex-col items-center justify-center">
      <div className="max-w-lg mx-auto w-full bg-white text-gray-900 rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-500 text-sm">Sign in to continue to your account</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5" noValidate>
          {/* Phone Number Input */}
          <div>
            <Input
              label="Phone Number"
              type="tel"
              id="phone"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="Enter your phone number"
              error={phoneError}
              autoComplete="tel"
              maxLength={11}
            />
          </div>

          {/* Password Input */}
          <div>
            <Input
              label="Password"
              type={"password"}
              id="password"
              value={password}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              onEyeToggle={handleEyeToggle}
              placeholder="Enter your password"
              showPasswordToggle={true}
              autoComplete="current-password"
            />

            {/* Password Strength Meter */}
            {showFeedback && password.length > 0 && (
              <div className="mt-2">
                <Progress value={strengthScore} max={3} />
                <div className="text-xs mt-1 text-gray-600">
                  {strengthScore === 0 && "Weak password"}
                  {strengthScore === 1 && "Fair password"}
                  {strengthScore === 2 && "Good password"}
                  {strengthScore === 3 && "Strong password"}
                </div>

                {/* Password Feedback */}
                {strengthErrors.length > 0 && (
                  <ul className="text-xs text-red-500 mt-1 list-disc pl-5">
                    {strengthErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Remember Me + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 select-none cursor-pointer group">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="text-gray-600 group-hover:text-gray-900">Remember me</span>
            </label>
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                if (onSwitchToForget) onSwitchToForget();
              }}>
              Forgot Password?
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">or continue with</span>
            </div>
          </div>

          {/* Social Sign-in (placeholders) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 shadow-sm">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </button>
          </div>

          {/* Additional Links */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Don't have an account?</span>
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                if (onSwitchToSignup) onSwitchToSignup();
              }}>
              Create one now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
