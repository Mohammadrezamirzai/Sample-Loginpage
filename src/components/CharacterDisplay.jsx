import TriangleCharacter from "./characters/TriangleCharacter";
import RectangleCharacter from "./characters/RectangleCharacter";
import CircleCharacter from "./characters/CircleCharacter";

const CharacterDisplay = ({
  isTyping = false,
  mousePosition,
  isTracking,
  isEyesClosed,
  isLookingRight,
  isLookingLeft = false,
  isTypingInInput = false,
  typingField,
  isInputFocused = false,
  isSad = false,
}) => {
  // Determine where characters should look based on focus state
  const getLookingDirection = () => {
    if (isInputFocused) {
      // When user clicks/focuses on ANY input field, look left (toward input area)
      return false;
    }
    // When not focused on input, use normal behavior (password visibility)
    return isLookingRight;
  };

  const lookingDirection = getLookingDirection();
  return (
    <div
      className="hidden lg:flex md:w-5/12 lg:w-1/2 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 items-center justify-center overflow-hidden p-4 min-h-screen select-none relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="text-center text-white pointer-events-auto relative z-10">
        <div className="w-64 h-64 bg-transparent rounded-lg flex items-center justify-center mb-4">
          {/* Blue Rectangle Character (left) - taller */}
          <div className="relative z-0 mb-48" style={{ animation: "entrance-bounce 0.8s ease-out" }}>
            <RectangleCharacter
              size={350}
              isTyping={isTyping}
              mousePosition={mousePosition}
              isTracking={isTracking}
              isEyesClosed={isEyesClosed}
              isLookingRight={lookingDirection}
              isLookingLeft={isLookingLeft}
              isTypingInInput={isTypingInInput}
              typingField={typingField}
              isSad={isSad}
            />
          </div>

          {/* Orange Triangle Character (middle) */}
          <div className="relative z-20 -ml-40 mt-8" style={{ animation: "entrance-bounce 0.8s ease-out 0.1s" }}>
            <TriangleCharacter
              size={300}
              isTyping={isTyping}
              mousePosition={mousePosition}
              isTracking={isTracking}
              isEyesClosed={isEyesClosed}
              isLookingRight={lookingDirection}
              isLookingLeft={isLookingLeft}
              isTypingInInput={isTypingInInput}
              typingField={typingField}
              isSad={isSad}
            />
          </div>

          {/* Red Circle Character (right) */}
          <div className="relative z-10 lg:-ml-20 mt-48" style={{ animation: "entrance-bounce 0.8s ease-out 0.2s" }}>
            <CircleCharacter
              size={240}
              isTyping={isTyping}
              mousePosition={mousePosition}
              isTracking={isTracking}
              isEyesClosed={isEyesClosed}
              isLookingRight={lookingDirection}
              isLookingLeft={isLookingLeft}
              isTypingInInput={isTypingInInput}
              typingField={typingField}
              isSad={isSad}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default CharacterDisplay;
