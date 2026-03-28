export type FooterLinkItem = {
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  title: string;
  items: FooterLinkItem[];
};

export type SupportContact = {
  label: string;
  value: string;
  description: string;
  href: string;
};

export type CompanyInfo = {
  companyName: string;
  registration: string;
  addresses: string[];
};

export type SocialLink = {
  label: string;
  href: string;
};
