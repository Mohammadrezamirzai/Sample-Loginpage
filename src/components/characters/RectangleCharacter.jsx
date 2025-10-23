import { useState } from "react";

const RectangleCharacter = ({
  size = 300,
  mousePosition,
  isTracking,
  isEyesClosed,
  isLookingRight,
  isLookingLeft = false,
  isTyping = false,
  isSad = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Rectangle dimensions
  const width = size * 0.7;
  const height = size;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="transition-transform duration-300 ease-out cursor-pointer"
      style={{
        transform: isHovered ? "scale(1.05)" : "scale(1)",
        filter: isHovered
          ? "drop-shadow(0 8px 16px rgba(0,0,0,0.2))"
          : "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
        animation: "float 6s ease-in-out infinite",
      }}>
      {/* Modern Blue Rectangle Body with Gradient */}
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="rectShine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity="0.3" />
        </filter>
        <filter id="rectGlow">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main Rectangle with Rounded Corners - Modern style */}
      <rect
        x={5}
        y={5}
        width={width - 10}
        height={height - 10}
        fill="url(#blueGradient)"
        rx={35}
        ry={35}
        stroke="#1e293b"
        strokeWidth="5"
        filter="url(#shadow)"
        className="transition-all duration-1000 ease-in-out"
        style={{
          transform: isHovered ? "scale(1.02)" : "scale(1)",
          transformOrigin: "center",
          animation: "breathe 4s ease-in-out infinite",
        }}
      />

      {/* Shine overlay */}
      <rect
        x={5}
        y={5}
        width={width - 10}
        height={height - 10}
        fill="url(#rectShine)"
        rx={35}
        ry={35}
        opacity="0.7"
      />

      {/* Enhanced highlight at the top */}
      <rect
        x={15}
        y={15}
        width={width - 30}
        height={height / 6}
        fill="rgba(255, 255, 255, 0.25)"
        rx={25}
        ry={25}
      />
      
      {/* Decorative sparkles */}
      <circle cx={width * 0.8} cy={height * 0.15} r="3" fill="#fff" opacity="0.8" />
      <circle cx={width * 0.85} cy={height * 0.2} r="2" fill="#fff" opacity="0.6" />

      {/* Left Eye - Updated to match triangle style */}
      <Eye
        cx={width * 0.3}
        cy={height * 0.4}
        mousePosition={mousePosition}
        isTracking={isTracking}
        isHovered={isHovered}
        isTyping={isTyping}
        isEyesClosed={isEyesClosed}
        isLookingRight={isLookingRight}
        isLookingLeft={isLookingLeft}
        eyeColor="#ffffff"
        pupilColor="#0f172a"
      />

      {/* Right Eye - Updated to match triangle style */}
      <Eye
        cx={width * 0.7}
        cy={height * 0.4}
        mousePosition={mousePosition}
        isTracking={isTracking}
        isHovered={isHovered}
        isTyping={isTyping}
        isEyesClosed={isEyesClosed}
        isLookingRight={isLookingRight}
        isLookingLeft={isLookingLeft}
        eyeColor="#ffffff"
        pupilColor="#0f172a"
      />

      {/* Mouth - changes based on sad state */}
      <path
        d={
          isSad
            ? `M ${width * 0.25} ${height * 0.78} Q ${width * 0.5} ${height * 0.7}, ${width * 0.75} ${height * 0.78}`  // Sad mouth
            : `M ${width * 0.25} ${height * 0.7} Q ${width * 0.5} ${height * (isHovered ? 0.78 : 0.75)}, ${width * 0.75} ${height * 0.7}`  // Happy mouth
        }
        stroke="#1e293b"
        strokeWidth="6"
        strokeLinecap="round"
        fill="transparent"
        className="transition-all duration-500 ease-out"
        style={{
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
        }}
      />

      {/* Blush cheeks - show only when not sad */}
      {!isSad && (
        <>
          <ellipse
            cx={width * 0.2}
            cy={height * 0.62}
            rx="10"
            ry="7"
            fill="#93c5fd"
            opacity="0.4"
          />
          <ellipse
            cx={width * 0.8}
            cy={height * 0.62}
            rx="10"
            ry="7"
            fill="#93c5fd"
            opacity="0.4"
          />
        </>
      )}

      {/* Tears when sad */}
      {isSad && (
        <>
          <ellipse cx={width * 0.25} cy={height * 0.48} rx="3" ry="8" fill="#60a5fa" opacity="0.7">
            <animate attributeName="cy" values={`${height * 0.48};${height * 0.62};${height * 0.48}`} dur="1.5s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx={width * 0.75} cy={height * 0.48} rx="3" ry="8" fill="#60a5fa" opacity="0.7">
            <animate attributeName="cy" values={`${height * 0.48};${height * 0.62};${height * 0.48}`} dur="1.5s" repeatCount="indefinite" />
          </ellipse>
        </>
      )}

    </svg>
  );
};

// Eye component for the rectangle character
const Eye = ({
  cx,
  cy,
  mousePosition,
  isTracking,
  isHovered,
  isTyping,
  isEyesClosed,
  isLookingRight,
  isLookingLeft,
}) => {
  // Clamp small offsets for snappy, user-friendly tracking without jitter or lag
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const pupilOffsetLimit = 8;
  const highlightOffsetLimit = 5;

  // Handle different eye states
  let rawPupilOffsetX = 0;
  let rawPupilOffsetY = 0;
  let rawHighlightOffsetX = 0;
  let rawHighlightOffsetY = 0;

  if (isLookingLeft) {
    // Look left state - pupils move to the left
    rawPupilOffsetX = -10;
    rawHighlightOffsetX = -10;
  } else if (isLookingRight) {
    // Look right state - pupils move to the right
    rawPupilOffsetX = 10;
    rawHighlightOffsetX = 10;
  } else if (isTracking) {
    // Normal tracking state
    rawPupilOffsetX = mousePosition.x * 0.25;
    rawPupilOffsetY = mousePosition.y * 0.25;
    rawHighlightOffsetX = mousePosition.x * 0.2;
    rawHighlightOffsetY = mousePosition.y * 0.2;
  }

  const pupilOffsetX = clamp(
    rawPupilOffsetX,
    -pupilOffsetLimit,
    pupilOffsetLimit
  );
  const pupilOffsetY = clamp(
    rawPupilOffsetY,
    -pupilOffsetLimit,
    pupilOffsetLimit
  );
  const highlightOffsetX = clamp(
    rawHighlightOffsetX,
    -highlightOffsetLimit,
    highlightOffsetLimit
  );
  const highlightOffsetY = clamp(
    rawHighlightOffsetY,
    -highlightOffsetLimit,
    highlightOffsetLimit
  );

  // If eyes are closed, render closed eye
  if (isEyesClosed) {
    return (
      <path
        d={`M${cx - 30} ${cy} Q${cx} ${cy - 10} ${cx + 30} ${cy}`}
        stroke="#1e293b"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        className="transition-all duration-200"
        style={{
          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.2))"
        }}
      />
    );
  }

  return (
    <g>
      {/* Eye white with modern styling */}
      <ellipse
        cx={cx}
        cy={cy}
        rx="28"
        ry="32"
        fill="#fff"
        stroke="#1e293b"
        strokeWidth="4"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered
            ? "translateY(-1px) scaleY(0.95)"
            : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
        }}
      />

      {/* Pupil with better styling */}
      <circle
        cx={cx + pupilOffsetX}
        cy={cy + pupilOffsetY - (isHovered ? 1.5 : 0)}
        r="20"
        fill="#1e293b"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered
            ? "translateY(-2px) scaleY(0.95)"
            : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />

      {/* Eye highlight - enhanced with multiple reflections */}
      <circle
        cx={cx - 7 + highlightOffsetX}
        cy={cy - 7 + highlightOffsetY - (isHovered ? 1.5 : 0)}
        r="9"
        fill="rgba(255, 255, 255, 0.95)"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered
            ? "translateY(-2px) scaleY(0.95)"
            : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />
      <circle
        cx={cx + 5 + highlightOffsetX}
        cy={cy + 3 + highlightOffsetY - (isHovered ? 1.5 : 0)}
        r="4"
        fill="rgba(255, 255, 255, 0.5)"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered
            ? "translateY(-2px) scaleY(0.95)"
            : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />
    </g>
  );
};

export default RectangleCharacter;
