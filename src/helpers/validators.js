export const validateName = (name) => {
  if (!name || name.trim().length < 20) {
    return "Name must be at least 20 characters";
  }
  if (name.trim().length > 60) {
    return "Name must not exceed 60 characters";
  }
  return "";
};

export const validateEmail = (email) => {
  if (!email) {
    return "Email is required";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please provide a valid email address";
  }
  return "";
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required";
  }
  if (password.length < 8 || password.length > 16) {
    return "Password must be between 8 and 16 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    return "Password must contain at least one special character";
  }
  return "";
};

export const validateAddress = (address) => {
  if (address && address.length > 400) {
    return "Address must not exceed 400 characters";
  }
  return "";
};