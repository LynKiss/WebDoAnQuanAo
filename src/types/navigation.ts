export type NavigationLink = {
  label: string;
  href: string;
  badge?: string;
};

export type NavigationSection = {
  title: string;
  links: NavigationLink[];
};

export type NavigationFeature = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export type NavigationGroup = {
  label: string;
  href: string;
  description: string;
  sections: NavigationSection[];
  featured: NavigationFeature;
};

export type AnnouncementItem = {
  id: string;
  label: string;
  href?: string;
};
