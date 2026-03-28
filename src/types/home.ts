export type LinkAction = {
  label: string;
  href: string;
};

export type HeroCampaign = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: LinkAction;
  secondaryAction: LinkAction;
  image: {
    src: string;
    alt: string;
  };
  highlights: string[];
};

export type CampaignBanner = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: {
    src: string;
    alt: string;
  };
  tone?: "primary" | "neutral" | "accent";
};

export type QuickEntryItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: {
    src: string;
    alt: string;
  };
  badge?: string;
};

export type TrustFeature = {
  id: string;
  title: string;
  description: string;
};

export type SupportCard = {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
};
