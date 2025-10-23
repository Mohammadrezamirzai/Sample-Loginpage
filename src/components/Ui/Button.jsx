const Button = ({
  type = "submit",
  children = "Login",
  className = "",
  disabled = false,
  ...props
}) => {
  const baseClasses =
    "w-full text-white py-3 px-4 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 shadow-md";
  const defaultStyles = className || "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 cursor-pointer";
  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";
  
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${defaultStyles} ${disabledStyles}`}
      {...props}>
      {children}
    </button>
  );
};

export default Button;
