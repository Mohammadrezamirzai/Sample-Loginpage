import { useState } from "react";


const CircleCharacter = ({
  size = 200, // Smaller than the triangle
  mousePosition,
  isTracking,
  isEyesClosed,
  isLookingRight,
  isLookingLeft = false,
  isTyping = false,
  isSad = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="transition-transform duration-300 ease-out cursor-pointer"
      style={{
        transform: isHovered ? "scale(1.05)" : "scale(1)",
        filter: isHovered ? "drop-shadow(0 8px 16px rgba(0,0,0,0.2))" : "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
        animation: "float 4.8s ease-in-out infinite",
      }}
    >
      {/* Definitions for gradients and filters */}
      <defs>
        <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="circleShine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id="circleShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodOpacity="0.35" />
        </filter>
        <filter id="circleGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main Circle with modern style */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 10}
        fill="url(#redGradient)"
        stroke="#1e293b"
        strokeWidth="5"
        filter="url(#circleShadow)"
        className="transition-all duration-1000 ease-in-out"
        style={{
          animation: "breathe 2.8s ease-in-out infinite, pulse-glow 4s ease-in-out infinite",
        }}
      />

      {/* Shine overlay */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 10}
        fill="url(#circleShine)"
        opacity="0.7"
      />

      {/* Enhanced highlight at the top */}
      <ellipse
        cx={size / 2}
        cy={size / 3}
        rx={size / 3}
        ry={size / 6}
        fill="rgba(255, 255, 255, 0.25)"
      />
      
      {/* Decorative sparkle */}
      <circle cx={size * 0.7} cy={size * 0.25} r="3" fill="#fff" opacity="0.8" />
      <circle cx={size * 0.75} cy={size * 0.3} r="2" fill="#fff" opacity="0.6" />

      {/* Left Eye */}
      <Eye
        cx={size * 0.35}
        cy={size * 0.4}
        mousePosition={mousePosition}
        isTracking={isTracking}
        isHovered={isHovered}
        isTyping={isTyping}
        isEyesClosed={isEyesClosed}
        isLookingRight={isLookingRight}
        isLookingLeft={isLookingLeft}
      />

      {/* Right Eye */}
      <Eye
        cx={size * 0.65}
        cy={size * 0.4}
        mousePosition={mousePosition}
        isTracking={isTracking}
        isHovered={isHovered}
        isTyping={isTyping}
        isEyesClosed={isEyesClosed}
        isLookingRight={isLookingRight}
        isLookingLeft={isLookingLeft}
      />

      {/* Mouth - changes based on sad state */}
      <path
        d={
          isSad
            ? `M${size * 0.3} ${size * 0.72} Q ${size / 2} ${size * 0.65} ${size * 0.7} ${size * 0.72}`  // Sad mouth
            : `M${size * 0.3} ${size * 0.65} Q ${size / 2} ${size * (isHovered ? 0.78 : 0.75)} ${size * 0.7} ${size * 0.65}`  // Happy mouth
        }
        stroke="#1e293b"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        className="transition-all duration-500 ease-out"
        style={{
          filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.2))"
        }}
      />

      {/* Blush cheeks - show only when not sad */}
      {!isSad && (
        <>
          <ellipse
            cx={size * 0.25}
            cy={size * 0.58}
            rx="12"
            ry="8"
            fill="#fca5a5"
            opacity="0.5"
          />
          <ellipse
            cx={size * 0.75}
            cy={size * 0.58}
            rx="12"
            ry="8"
            fill="#fca5a5"
            opacity="0.5"
          />
        </>
      )}

      {/* Tears when sad */}
      {isSad && (
        <>
          <ellipse cx={size * 0.32} cy={size * 0.48} rx="3" ry="7" fill="#60a5fa" opacity="0.7">
            <animate attributeName="cy" values={`${size * 0.48};${size * 0.58};${size * 0.48}`} dur="1.5s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx={size * 0.68} cy={size * 0.48} rx="3" ry="7" fill="#60a5fa" opacity="0.7">
            <animate attributeName="cy" values={`${size * 0.48};${size * 0.58};${size * 0.48}`} dur="1.5s" repeatCount="indefinite" />
          </ellipse>
        </>
      )}

    </svg>
  );
};

// Eye component for the circle character
const Eye = ({ cx, cy, mousePosition, isTracking, isHovered, isTyping, isEyesClosed, isLookingRight, isLookingLeft }) => {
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
        rx="22"
        ry="25"
        fill="#fff"
        stroke="#1e293b"
        strokeWidth="4"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered ? "translateY(-1px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
        }}
      />

      {/* Pupil with gradient */}
      <circle
        cx={cx + pupilOffsetX}
        cy={cy + pupilOffsetY - (isHovered ? 1.2 : 0)}
        r="15"
        fill="#1e293b"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered ? "translateY(-2px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />

      {/* Eye highlight - enhanced */}
      <circle
        cx={cx - 6 + highlightOffsetX}
        cy={cy - 6 + highlightOffsetY - (isHovered ? 1.2 : 0)}
        r="7"
        fill="rgba(255, 255, 255, 0.95)"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered ? "translateY(-2px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />
      <circle
        cx={cx + 4 + highlightOffsetX}
        cy={cy + 2 + highlightOffsetY - (isHovered ? 1.2 : 0)}
        r="3"
        fill="rgba(255, 255, 255, 0.5)"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered ? "translateY(-2px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />
    </g>
  );
};

export default CircleCharacter;
