import { useState } from "react";

const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
  onEyeToggle,
  label,
  id,
  error,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const togglePasswordVisibility = () => {
    const newShowPassword = !showPassword;
    setShowPassword(newShowPassword);
    // Call the callback if provided
    if (onEyeToggle) {
      onEyeToggle(newShowPassword);
    }
  };

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`
            w-full px-4 py-3 border-2 rounded-xl
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50
            focus:border-blue-500 transition-all duration-200
            placeholder-gray-400 text-gray-900 font-medium
            ${error ? "border-red-400 focus:border-red-500 focus:ring-red-400" : "border-gray-200 hover:border-gray-300"}
            ${isPassword ? "pr-12" : ""}
            ${className}
          `}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 transform -translate-y-1/2
                       p-2 hover:bg-gray-100 rounded-lg transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
            aria-label={showPassword ? "Hide password" : "Show password"}>
            <img
              src={
                showPassword
                  ? "/svg/eye-open-svgrepo-com.svg"
                  : "/svg/eye-close-svgrepo-com.svg"
              }
              alt={showPassword ? "Hide password" : "Show password"}
              width="20"
              height="20"
              className="text-gray-600 hover:text-gray-800 cursor-pointer transition-colors duration-200"
            />
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
