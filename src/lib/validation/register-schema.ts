import { isStrongPassword } from "./password-schema";

export type RegisterValues = {
  fullName: string; businessName: string; email: string; phone: string; country: string;
  password: string; confirmPassword: string; terms: boolean;
};
export type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

export function validateRegister(values: RegisterValues): RegisterErrors {
  const errors: RegisterErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!values.businessName.trim()) errors.businessName = "Enter your business name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.country) errors.country = "Select your country.";
  if (!values.phone.trim()) errors.phone = "Enter your phone number.";
  else if (!/^\+[1-9]\d{7,14}$/.test(values.phone.replace(/[\s()-]/g, ""))) errors.phone = "Use international format, such as +255 747 461 440.";
  if (!isStrongPassword(values.password)) errors.password = "Your password must meet every requirement below.";
  if (values.confirmPassword !== values.password) errors.confirmPassword = "Passwords do not match.";
  if (!values.terms) errors.terms = "Accept the Terms and Privacy Policy to continue.";
  return errors;
}
