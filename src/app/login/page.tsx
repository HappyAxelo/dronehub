import { LoginForm } from "@/components/login-form";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const settings = await getSiteSettings();
  return <LoginForm logoUrl={settings.logoUrl} siteName={settings.siteName} />;
}
