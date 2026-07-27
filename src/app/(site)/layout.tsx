import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <>
      <SiteHeader logoUrl={settings.logoUrl} shortName={settings.shortName} />
      <main>{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
