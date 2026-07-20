const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

function isStrongPassword(password) {
  if (typeof password !== 'string' || password.length < 8) return false;
  return /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);
}

function isNonEmptyString(value, { maxLength = 255 } = {}) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

function isPositiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

module.exports = {
  isValidEmail,
  isStrongPassword,
  isNonEmptyString,
  isPositiveNumber,
};
