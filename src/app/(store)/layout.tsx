import ComingSoonGate from "@/components/ComingSoonGate";
import { storeSettings, storefrontIsOpen } from "@/lib/shiningroom/server";
export const dynamic = "force-dynamic";
export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await storeSettings();
  return (await storefrontIsOpen()) ? (
    children
  ) : (
    <ComingSoonGate message={settings.closed_message} />
  );
}
