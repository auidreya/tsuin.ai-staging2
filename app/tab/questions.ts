// Technical Advisory Board form: answer options shared by the form and the API
// route, so the server only accepts choices the form actually offers. Keys
// match the columns in public.waitlist_responses.

export const OTHER = "Other";

export const ROLES = [
  "Software engineer",
  "Founder or CTO",
  "AI or ML researcher",
  "Product or design",
  "Student",
  OTHER,
] as const;

export const YEARS = ["Less than 1", "1 to 3", "3 to 5", "5 to 10", "10+"] as const;

export const CODEBASES = [
  "Side projects or personal",
  "Startup product",
  "Large company or monorepo",
  "Open source",
  "Research code",
  OTHER,
] as const;

export const CONTEXT_LOSS = ["Every session", "A few times a day", "A few times a week", "Rarely"] as const;

export const TOOLS = [
  "ChatGPT",
  "Claude",
  "Claude Code",
  "Cursor",
  "GitHub Copilot",
  "Gemini",
  "Windsurf",
  OTHER,
] as const;

export const INTERVIEW = ["Yes, happy to", "Maybe later", "No thanks"] as const;

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;

// Limits the API enforces; the form uses the same ones as maxLength.
export const MAX = {
  name: 120,
  email: 254,
  other: 120,
  long: 2000,
  street: 300,
  short: 120,
} as const;
