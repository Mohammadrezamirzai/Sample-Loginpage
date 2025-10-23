
import { useState } from "react";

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
        rx="28"
        ry="32"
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

      {/* Pupil with enhanced styling */}
      <circle
        cx={cx + pupilOffsetX}
        cy={cy + pupilOffsetY - (isHovered ? 1.5 : 0)}
        r="20"
        fill="#1e293b"
        className="transition-opacity duration-200 ease-out"
        style={{
          transform: isHovered ? "translateY(-2px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />

      {/* Eye highlight - enhanced with multiple reflections */}
      <circle
        cx={cx - 7 + highlightOffsetX}
        cy={cy - 7 + highlightOffsetY - (isHovered ? 1.5 : 0)}
        r="9"
        fill="rgba(255, 255, 255, 0.95)"
        className="transition-opacity duration-150 ease-out"
        style={{
          transform: isHovered ? "translateY(-1px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 1,
        }}
      />
      <circle
        cx={cx + 5 + highlightOffsetX}
        cy={cy + 3 + highlightOffsetY - (isHovered ? 1.5 : 0)}
        r="4"
        fill="rgba(255, 255, 255, 0.5)"
        className="transition-opacity duration-150 ease-out"
        style={{
          transform: isHovered ? "translateY(-1px) scaleY(0.95)" : "translateY(0) scaleY(1)",
          opacity: isEyesClosed ? 0 : 0.8,
        }}
      />
    </g>
  );
};

// Closed eye component for typing state
const ClosedEye = ({ cx, cy }) => (
  <path
    d={`M${cx - 30} ${cy} Q${cx} ${cy - 10} ${cx + 30} ${cy}`}
    stroke="#1e293b"
    strokeWidth="5"
    strokeLinecap="round"
    fill="none"
    className="transition-all duration-200"
    style={{
      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.2))"
    }}
  />
);

// Main TriangleCharacter component
export default function TriangleCharacter({
  size = 300,
  className = "",
  isTyping = false,
  mousePosition = { x: 0, y: 0 },
  isTracking = false,
  isEyesClosed = false,
  isLookingRight = false,
  isLookingLeft = false,
  isSad = false,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      className={`flex items-center justify-center rounded-2xl transition-all duration-500 ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}>
      <svg
        viewBox="0 0 400 360"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg transition-all duration-300 cursor-pointer"
        style={{
          animation: "float 5.5s ease-in-out infinite",
          transform: isHovered ? "scale(1.05)" : "scale(1)",
          filter: isHovered ? "drop-shadow(0 8px 16px rgba(0,0,0,0.2))" : "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
        }}>
        {/* Gradient definitions */}
        <defs>
          <linearGradient
            id="triangleGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <linearGradient id="triangleShine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="innerShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
            <feOffset dx="0" dy="2" result="offsetblur"/>
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.5"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main triangle body */}
        <path
          d="M200 40 L360 320 L40 320 Z"
          fill="url(#triangleGradient)"
          stroke="#1e293b"
          strokeWidth="6"
          strokeLinejoin="round"
          filter="url(#glow)"
          className="transition-all duration-500"
          style={{
            transform: isHovered ? "scale(1.02)" : "scale(1)",
            transformOrigin: "center",
            animation: "breathe 4.5s ease-in-out infinite, wiggle 10s ease-in-out infinite",
          }}
        />
        
        {/* Shine overlay */}
        <path
          d="M200 40 L360 320 L40 320 Z"
          fill="url(#triangleShine)"
          opacity="0.6"
          className="transition-all duration-500"
          style={{
            transformOrigin: "center",
          }}
        />

        {/* Eyes - handle different states */}
        <g>
          {/* Eyes with state management */}
          <g
            className="transition-opacity duration-300 ease-in-out"
            style={{ opacity: isEyesClosed ? 0 : 1 }}>
            <Eye
              cx={150}
              cy={170}
              mousePosition={mousePosition}
              isTracking={isTracking}
              isHovered={isHovered}
              isTyping={isTyping}
              isEyesClosed={isEyesClosed}
              isLookingRight={isLookingRight}
              isLookingLeft={isLookingLeft}
            />
            <Eye
              cx={250}
              cy={170}
              mousePosition={mousePosition}
              isTracking={isTracking}
              isHovered={isHovered}
              isTyping={isTyping}
              isEyesClosed={isEyesClosed}
              isLookingRight={isLookingRight}
              isLookingLeft={isLookingLeft}
            />
          </g>

          {/* Closed eyes for typing state */}
          <g
            className="transition-opacity duration-300 ease-in-out"
            style={{ opacity: isEyesClosed ? 1 : 0 }}>
            <ClosedEye cx={150} cy={170} />
            <ClosedEye cx={250} cy={170} />
          </g>
        </g>

        {/* Mouth - changes based on sad state */}
        <path
          d={
            isSad
              ? "M140 260 Q200 230 260 260"  // Sad mouth (upside down)
              : isHovered
              ? "M140 240 Q200 285 260 240"  // Big smile
              : "M140 240 Q200 275 260 240"  // Normal smile
          }
          fill="none"
          stroke="#1e293b"
          strokeWidth="8"
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
          style={{
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
          }}
        />

        {/* Decorative details */}
        {!isSad && (
          <>
            <circle cx="140" cy="230" r="4" fill="#f97316" opacity="0.6" />
            <circle cx="260" cy="230" r="4" fill="#f97316" opacity="0.6" />
          </>
        )}
        
        {/* Tears when sad */}
        {isSad && (
          <>
            <ellipse cx="140" cy="210" rx="4" ry="8" fill="#60a5fa" opacity="0.7">
              <animate attributeName="cy" values="210;240;210" dur="1.5s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="260" cy="210" rx="4" ry="8" fill="#60a5fa" opacity="0.7">
              <animate attributeName="cy" values="210;240;210" dur="1.5s" repeatCount="indefinite" />
            </ellipse>
          </>
        )}

        {/* Floating particles with improved animation */}
        <g className="opacity-70">
          <circle cx="100" cy="100" r="3" fill="#fff">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 5,-25; 0,0"
              dur="3s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="300" cy="80" r="2.5" fill="#fff">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; -3,-20; 0,0"
              dur="4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur="4s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="80" cy="200" r="2" fill="#fff">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 4,-15; 0,0"
              dur="2.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.5;1;0.5"
              dur="2.5s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
    </div>
  );
}
