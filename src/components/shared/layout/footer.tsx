import { SITE_NAME, SITE_TAGLINE } from "@/constants/site";
import { companyInfo, footerLinkGroups, footerSocialLinks, supportContacts } from "@/data/mock/site/footer";
import { FooterBottom } from "@/components/shared/layout/footer-bottom";
import { FooterCompanyInfo } from "@/components/shared/layout/footer-company-info";
import { FooterLinks } from "@/components/shared/layout/footer-links";
import { FooterTopSupport } from "@/components/shared/layout/footer-top-support";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-[#f3efe8]">
      <div className="container-shell space-y-10 py-14 lg:py-16">
        <FooterTopSupport contacts={supportContacts} />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="surface-card p-6">
            <p className="font-display text-3xl font-bold tracking-[0.08em] text-primary">
              {SITE_NAME}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
              {SITE_TAGLINE}
            </p>
          </div>

          <FooterLinks groups={footerLinkGroups} />
        </div>

        <FooterCompanyInfo companyInfo={companyInfo} />
        <FooterBottom socialLinks={footerSocialLinks} />
      </div>
    </footer>
  );
}
