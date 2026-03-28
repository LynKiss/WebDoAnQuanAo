import type { CompanyInfo } from "@/types/footer";

type FooterCompanyInfoProps = {
  companyInfo: CompanyInfo;
};

export function FooterCompanyInfo({ companyInfo }: FooterCompanyInfoProps) {
  return (
    <div className="surface-card p-6">
      <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Thong tin doanh nghiep
      </h2>
      <p className="mt-4 text-base font-semibold text-foreground">
        {companyInfo.companyName}
      </p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {companyInfo.registration}
      </p>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
        {companyInfo.addresses.map((address) => (
          <li key={address}>{address}</li>
        ))}
      </ul>
    </div>
  );
}
