const checkPasswordStrength = (password) => {
  if (!password)
    return { score: 0, isStrong: false, errors: ["Password is required"] };

  let score = 0;
  const errors = [];

  if (password.length < 5) {
    errors.push("Password must be at least 5 characters");
  } else {
    score += 1;
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain an uppercase letter");
  } else {
    score += 1;
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push("Password must contain a special character");
  } else {
    score += 1;
  }

  const isStrong = score >= 3;

  return {
    score,
    isStrong,
    errors,
  };
};


export const isPhoneNumberLengthValid = (phoneNumber) => {
  const digitsOnly = (phoneNumber || "").replace(/\D/g, "");
  return digitsOnly.length === 11;
};

export default checkPasswordStrength;

export const PHONE_NUMBER_ERROR = "Incorrect phone number";
