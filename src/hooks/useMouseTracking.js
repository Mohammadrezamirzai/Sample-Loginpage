
import { useState,useEffect, useRef } from "react";

export const useMouseTracking = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTracking, setIsTracking] = useState(false);
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // Animate toward target only when needed to reduce re-renders
  const stepTowardTarget = () => {
    const followEasing = isTracking ? 0.25 : 0.15;
    setMousePosition((prev) => {
      const nx = prev.x + (targetPosition.x - prev.x) * followEasing;
      const ny = prev.y + (targetPosition.y - prev.y) * followEasing;
      const dx = targetPosition.x - nx;
      const dy = targetPosition.y - ny;
      const done = Math.abs(dx) < 0.3 && Math.abs(dy) < 0.3;
      if (!done) {
        rafRef.current = requestAnimationFrame(stepTowardTarget);
      } else {
        rafRef.current = null;
      }
      return { x: nx, y: ny };
    });
  };

  const handleMouseMove = (e) => {
    if (!isTracking) setIsTracking(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;

    // Limit movement for subtle, user-friendly tracking
    const maxDistance = 24;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const limitedDistance = Math.min(distance, maxDistance);

    const angle = Math.atan2(deltaY, deltaX);
    const limitedX = Math.cos(angle) * limitedDistance;
    const limitedY = Math.sin(angle) * limitedDistance;

    setTargetPosition({ x: limitedX, y: limitedY });
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(stepTowardTarget);
    }
  };

  const handleMouseEnter = () => {
    setIsTracking(true);
    // Snap toward the current target to avoid initial catch-up lag
    setMousePosition((prev) => ({
      x: prev.x * 0.5 + targetPosition.x * 0.5,
      y: prev.y * 0.5 + targetPosition.y * 0.5,
    }));
  };

  const handleMouseLeave = () => {
    setIsTracking(false);
    setTargetPosition({ x: 0, y: 0 });
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(stepTowardTarget);
    }
  };

  return {
    mousePosition,
    isTracking,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  };
};
