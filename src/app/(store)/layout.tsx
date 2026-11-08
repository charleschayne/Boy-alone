import ComingSoonGate from "@/components/ComingSoonGate";
import { storeSettings } from "@/lib/shiningroom/server";
export const dynamic = "force-dynamic";
export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await storeSettings();
  const locked = true;
  return locked ? (
    <ComingSoonGate message={settings.closed_message} />
  ) : (
    children
  );
}
