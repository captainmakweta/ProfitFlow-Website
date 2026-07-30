export const passwordRequirements = [
  { label: "At least 8 characters", test: (value: string) => value.length >= 8 },
  { label: "One uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "One lowercase letter", test: (value: string) => /[a-z]/.test(value) },
  { label: "One number", test: (value: string) => /\d/.test(value) },
  { label: "One special character", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

export const passwordScore = (value: string) => passwordRequirements.filter((requirement) => requirement.test(value)).length;
export const isStrongPassword = (value: string) => passwordScore(value) === passwordRequirements.length;
