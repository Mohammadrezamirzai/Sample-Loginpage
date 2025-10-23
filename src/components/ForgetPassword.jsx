import { useState } from "react";
import Input from "./Ui/Input";
import Button from "./Ui/Button";
import {
  isPhoneNumberLengthValid,
  PHONE_NUMBER_ERROR,
} from "../utils/password";

const ForgetPassword = ({
  onBackToLogin,
  onResetSuccess,
  onValidationError,
}) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const validate = () => {
    if (!isPhoneNumberLengthValid(phoneNumber)) {
      setPhoneError(PHONE_NUMBER_ERROR);
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    setIsSubmitting(true);

    if (!validate()) {
      // Validation failed - trigger sad characters
      if (onValidationError) {
        onValidationError();
      }
      setIsSubmitting(false);
      return;
    }

    // Success - trigger success notification
    if (onResetSuccess) {
      onResetSuccess({
        message: "Password reset link sent to your phone!",
        phoneNumber,
      });
    }

    // Reset form after successful submission
    setTimeout(() => {
      setPhoneNumber("");
      setPhoneError("");
      setHasAttemptedSubmit(false);
      setIsSubmitting(false);
    }, 2000);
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

  return (
    <div className="w-full md:w-1/2 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 md:p-8 flex flex-col items-center justify-center">
      <div className="max-w-lg mx-auto w-full bg-white text-gray-900 rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Forgot Password?
          </h2>
          <p className="text-gray-500 text-sm">
            Enter your phone number and we'll send you a reset link
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Phone Number Input */}
          <div>
            <Input
              label="Phone Number"
              type="tel"
              id="reset-phone"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="Enter your phone number"
              error={phoneError}
              autoComplete="tel"
              maxLength={11}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200">
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending reset link...
              </span>
            ) : (
              "Send Reset Link"
            )}
          </Button>

          {/* Back to Login */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                Remember your password?
              </span>
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                if (onBackToLogin) onBackToLogin();
              }}>
              Back to Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;

