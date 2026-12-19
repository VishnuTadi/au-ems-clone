import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-shopping-cart" title="Challan / Online Payment">
        <p className="text-muted">
          Payment flows are disabled in this demo. No real transaction is processed.
        </p>
      </PanelCard>
    </Shell>
  );
}
