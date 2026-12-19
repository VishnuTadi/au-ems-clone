import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-list" title="Print Receipt">
        <p className="text-muted">
          No receipt available to print in this demo.
        </p>
      </PanelCard>
    </Shell>
  );
}
