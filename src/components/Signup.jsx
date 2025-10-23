import { useState } from "react";
import Input from "./Ui/Input";
import Button from "./Ui/Button";
import checkPasswordStrength, {
  isPhoneNumberLengthValid,
  PHONE_NUMBER_ERROR,
} from "../utils/password";
import Progress from "./Ui/Progressbar";

const Signup = ({
  onTypingChange,
  onPasswordEyeToggle,
  onSignupSuccess,
  onSwitchToLogin,
  onValidationError,
}) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [strengthScore, setStrengthScore] = useState(0);
  const [strengthErrors, setStrengthErrors] = useState([]);
  const [errors, setErrors] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (!isPhoneNumberLengthValid(phoneNumber))
      next.phoneNumber = PHONE_NUMBER_ERROR;
    const { isStrong } = checkPasswordStrength(password);
    if (!isStrong) next.password = "Password is not strong enough.";
    if (confirmPassword !== password)
      next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowFeedback(true);
    if (!validate()) {
      // Validation failed - trigger sad characters
      if (onValidationError) {
        onValidationError();
      }
      setIsSubmitting(false);
      return;
    }
    if (onSignupSuccess) {
      onSignupSuccess({
        message: "Account created successfully!",
        fullName,
        phoneNumber,
      });
    }
    setTimeout(() => {
      setFullName("");
      setPhoneNumber("");
      setPassword("");
      setConfirmPassword("");
      setIsSubmitting(false);
      if (onSwitchToLogin) onSwitchToLogin();
    }, 1500);
  };

  const handlePasswordChange = (e) => {
    const next = e.target.value;
    setPassword(next);
    const { score, errors } = checkPasswordStrength(next);
    setStrengthErrors(errors);
    setStrengthScore(score);
    if (onTypingChange) onTypingChange(next.length > 0 || isPasswordVisible);
  };

  const handlePasswordBlur = () =>
    onTypingChange && onTypingChange(isPasswordVisible);

  const handleEyeToggle = (isVisible) => {
    setIsPasswordVisible(isVisible);
    if (onPasswordEyeToggle) onPasswordEyeToggle(isVisible);
    if (onTypingChange) onTypingChange(password.length > 0 || isVisible);
  };

  return (
    <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8 flex flex-col justify-center">
      <div className="max-w-md mx-auto w-full bg-white text-gray-900 rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Create Account
          </h2>
          <p className="text-gray-500 text-sm">Join us today! It only takes a minute</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <Input
              label="Full Name"
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              error={errors.fullName}
              autoComplete="name"
            />
          </div>

          <div>
            <Input
              label="Phone Number"
              type="tel"
              id="signup-phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your phone number"
              error={errors.phoneNumber}
              autoComplete="tel"
              maxLength={11}
            />
          </div>

          <div>
            <Input
              label="Password"
              type="password"
              id="signup-password"
              value={password}
              onChange={handlePasswordChange}
              onBlur={handlePasswordBlur}
              onEyeToggle={handleEyeToggle}
              placeholder="Create a strong password"
              showPasswordToggle={true}
              autoComplete="new-password"
            />

            {showFeedback && password.length > 0 && (
              <div className="mt-2">
                <Progress value={strengthScore} max={3} />
                <div className="text-xs mt-1 text-gray-600">
                  {strengthScore === 0 && "Weak password"}
                  {strengthScore === 1 && "Fair password"}
                  {strengthScore === 2 && "Good password"}
                  {strengthScore === 3 && "Strong password"}
                </div>
                {errors.password && (
                  <div className="text-xs text-red-500 mt-1">
                    {errors.password}
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <Input
              label="Confirm Password"
              type={isPasswordVisible ? "text" : "password"}
              id="signup-confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              error={errors.confirmPassword}
              autoComplete="new-password"
              showPasswordToggle={false}
            />
          </div>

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
                Creating account...
              </span>
            ) : (
              "Create Account"
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Already have an account?</span>
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline transition-colors duration-200"
              onClick={onSwitchToLogin}>
              Sign in instead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
