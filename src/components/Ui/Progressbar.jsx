

const Progress = ({
  value = 0,
  max = 100,
  color,
  label = "Progress",
  className = "",
}) => {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  
  // Automatically determine color based on password strength value
  let strengthColor = color;
  if (!color) {
    if (value === 0) strengthColor = "bg-red-500";
    else if (value === 1) strengthColor = "bg-orange-500";
    else if (value === 2) strengthColor = "bg-yellow-500";
    else if (value === 3) strengthColor = "bg-green-500";
    else strengthColor = "bg-green-500";
  }

  return (
    <div
      className={`w-full h-2.5 rounded-full bg-gray-200 overflow-hidden shadow-inner ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      tabIndex={0}>
      <div
        className={`h-full transition-all duration-500 ease-out rounded-full ${strengthColor} shadow-sm`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};

export default Progress;
