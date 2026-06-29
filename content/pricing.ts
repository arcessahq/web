export type Tier = {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  unit?: string;
  description: string;
  cta: string;
  featuresLabel: string;
  features: string[];
  highlighted?: boolean;
};

export const tiers: Tier[] = [
  {
    name: "Self-host",
    priceMonthly: "$0",
    priceYearly: "$0",
    description: "The full control plane, Apache 2.0. Every feature, no paywalls.",
    cta: "Get Started",
    featuresLabel: "Includes everything",
    features: [
      "MCP runtime, catalog & federation",
      "Policy, guardrails, approvals & budgets",
      "OIDC + SAML SSO, SCIM, fine-grained RBAC",
      "ClickHouse audit, usage & session replay",
      "A2A agent gateway",
      "Community support (GitHub)",
    ],
    highlighted: true,
  },
  {
    name: "Managed Cloud",
    priceMonthly: "Soon",
    priceYearly: "Soon",
    description: "Hosted and operated for you — same open-source core.",
    cta: "Join the waitlist",
    featuresLabel: "Everything in Self-host, plus",
    features: [
      "Fully managed & auto-upgraded",
      "Backups & monitoring included",
      "No infrastructure to run",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    description: "Support and services around your self-hosted deployment.",
    cta: "Contact us",
    featuresLabel: "For regulated & large-scale orgs",
    features: [
      "Deployment & migration assistance",
      "Architecture review & training",
      "SLAs & dedicated support channel",
      "Custom agreements",
    ],
  },
];
