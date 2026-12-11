export const SITE_URL = "https://www.tsuin.ai";
export const SITE_NAME = "tsuin";

// Every Stripe link on the site is the same product: Solo, one-time.
export const STRIPE_PREORDER_URL = "https://buy.stripe.com/bJe8wR1ORgxQcqF6jl5Vu02";

export const GITHUB_URL = "https://github.com/Tsuin-AI/shibasuke";

export const CONTACT_EMAIL = "hello@tsuin.ai";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/tsuin-ai" },
  { label: "Discord", href: "https://discord.gg/5DyMNFum44" },
  { label: "Instagram", href: "https://www.instagram.com/tsuin.ai/" },
  { label: "Reddit", href: "https://www.reddit.com/r/Tsuin/" },
] as const;

export const NAV_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Research", href: "/research" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const GTM_ID = "GTM-KKZJWMVZ";
export const GA_ID = "G-EPN2VM6WKJ";
