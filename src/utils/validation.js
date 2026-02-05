
import * as EmailValidator from "email-validator";

export function isValidEmail(email) {
  return EmailValidator.validate(String(email || "").trim());
}

export function validatePassword(password) {
  const pw = String(password || "");

  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (!/[a-z]/.test(pw)) return "Password must include a lowercase letter.";
  if (!/[A-Z]/.test(pw)) return "Password must include an uppercase letter.";
  if (!/[0-9]/.test(pw)) return "Password must include a number (0-9).";
  if (!/[^A-Za-z0-9\s]/.test(pw)) return "Password must include a special character.";

  return "";
}